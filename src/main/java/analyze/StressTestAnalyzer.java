package analyze;

import org.jfree.chart.ChartFactory;
import org.jfree.chart.ChartPanel;
import org.jfree.chart.JFreeChart;
import org.jfree.chart.plot.PlotOrientation;
import org.jfree.chart.plot.XYPlot;
import org.jfree.chart.renderer.xy.XYLineAndShapeRenderer;
import org.jfree.data.xy.XYSeries;
import org.jfree.data.xy.XYSeriesCollection;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;

import javax.swing.*;
import java.awt.*;
import java.io.File;
import java.io.FileReader;
import java.io.IOException;
import java.util.*;
import java.util.List;

public class StressTestAnalyzer {

    private static final long RESPONSE_THRESHOLD_MS = 460;

    static class RequestSample {
        long timestamp;
        long responseTime;
        String responseCode;
        String threadName;
        boolean success;

        RequestSample(long timestamp, long responseTime, String responseCode, String threadName, boolean success) {
            this.timestamp = timestamp;
            this.responseTime = responseTime;
            this.responseCode = responseCode;
            this.threadName = threadName;
            this.success = success;
        }
    }

    public static void main(String[] args) {
        String csvFile = "results/stress/results_config3.csv";

        try {
            List<RequestSample> samples = loadResults(csvFile);

            if (samples.isEmpty()) {
                System.err.println("Файл " + csvFile + " не найден или пуст");
                return;
            }

            SwingUtilities.invokeLater(() -> createLoadVsResponseChart(samples));

        } catch (Exception e) {
            System.err.println("Ошибка: " + e.getMessage());
        }
    }

    private static List<RequestSample> loadResults(String filename) throws IOException {
        List<RequestSample> samples = new ArrayList<>();
        File file = new File(filename);

        if (!file.exists()) {
            System.err.println("Файл " + filename + " не найден или пуст");
            return samples;
        }

        try (FileReader reader = new FileReader(file);
             CSVParser parser = CSVFormat.DEFAULT.builder()
                     .setHeader()
                     .setSkipHeaderRecord(true)
                     .build()
                     .parse(reader)) {

            for (CSVRecord record : parser) {
                try {
                    long timestamp = Long.parseLong(record.get("timeStamp"));
                    long responseTime = Long.parseLong(record.get("elapsed"));
                    String responseCode = record.get("responseCode");
                    String threadName = record.get("threadName");
                    boolean success = "true".equals(record.get("success"));

                    samples.add(new RequestSample(timestamp, responseTime, responseCode, threadName, success));
                } catch (Exception e) {
                    System.err.println("Пропуск битой строки  ;(");
                }
            }
        }

        return samples;
    }

    private static void createLoadVsResponseChart(List<RequestSample> samples) {
        List<RequestSample> successfulSamples = samples.stream()
                .filter(s -> "200".equals(s.responseCode))
                .toList();

        if (successfulSamples.isEmpty()) {
            System.err.println("Нет успешных запросов для построения графиков");
            return;
        }

        long startTime = successfulSamples.get(0).timestamp;

        XYSeries violationPercentSeries = new XYSeries("% > " + RESPONSE_THRESHOLD_MS + "ms");
        XYSeries avgResponseTimeSeries = new XYSeries("Average Response Time (ms)");
        XYSeries thresholdSeries = new XYSeries("Threshold");
        XYSeries hundredPercentSeries = new XYSeries("100% Violation Line");

        int maxUsers = 500;
        int rampUpTime = 600;
        Map<Integer, LoadStats> statsByInterval = new TreeMap<>();

        for (RequestSample sample : successfulSamples) {
            int interval = (int) ((sample.timestamp - startTime) / 5000);
            statsByInterval.computeIfAbsent(interval, k -> new LoadStats());
            statsByInterval.get(interval).addSample(sample);
        }

        for (Map.Entry<Integer, LoadStats> entry : statsByInterval.entrySet()) {
            int interval = entry.getKey();
            LoadStats stats = entry.getValue();

            double timeSeconds = interval * 5.0;
            int estimatedUsers = (int) (timeSeconds * (maxUsers / (double) rampUpTime));
            estimatedUsers = Math.max(5, Math.min(maxUsers, estimatedUsers));

            violationPercentSeries.add(estimatedUsers, stats.violationPercentage);
            avgResponseTimeSeries.add(estimatedUsers, stats.averageResponseTime);
        }

        thresholdSeries.add(0, RESPONSE_THRESHOLD_MS);
        thresholdSeries.add(maxUsers, RESPONSE_THRESHOLD_MS);
        hundredPercentSeries.add(0, 100);
        hundredPercentSeries.add(maxUsers, 100);

        JFrame frame = new JFrame("Load Test Charts");
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setLayout(new GridLayout(2, 1, 10, 10));

        XYSeriesCollection dataset1 = new XYSeriesCollection();
        dataset1.addSeries(violationPercentSeries);
        dataset1.addSeries(hundredPercentSeries);

        JFreeChart chart1 = ChartFactory.createXYLineChart(
                "Requests Exceeding Threshold",
                "Concurrent Users",
                "% of Requests",
                dataset1,
                PlotOrientation.VERTICAL,
                true,
                true,
                false
        );

        XYPlot plot1 = chart1.getXYPlot();
        XYLineAndShapeRenderer renderer1 = new XYLineAndShapeRenderer();
        renderer1.setSeriesPaint(0, Color.BLUE);
        renderer1.setSeriesPaint(1, Color.RED);
        plot1.setRenderer(renderer1);

        XYSeriesCollection dataset2 = new XYSeriesCollection();
        dataset2.addSeries(avgResponseTimeSeries);
        dataset2.addSeries(thresholdSeries);

        JFreeChart chart2 = ChartFactory.createXYLineChart(
                "Average Response Time",
                "Concurrent Users",
                "Response Time (ms)",
                dataset2,
                PlotOrientation.VERTICAL,
                true,
                true,
                false
        );

        XYPlot plot2 = chart2.getXYPlot();
        XYLineAndShapeRenderer renderer2 = new XYLineAndShapeRenderer();
        renderer2.setSeriesPaint(0, new Color(51, 153, 255));
        renderer2.setSeriesPaint(1, Color.RED);
        plot2.setRenderer(renderer2);

        ChartPanel panel1 = new ChartPanel(chart1);
        ChartPanel panel2 = new ChartPanel(chart2);
        panel1.setPreferredSize(new Dimension(900, 400));
        panel2.setPreferredSize(new Dimension(900, 400));

        frame.add(panel1);
        frame.add(panel2);
        frame.pack();
        frame.setLocationRelativeTo(null);
        frame.setVisible(true);

        saveChartToFile(chart1, "chart/violation_chart.png");
        saveChartToFile(chart2, "chart/response_time_chart.png");

        System.out.println("Графики сохранены: violation_chart.png, response_time_chart.png");
    }

    static class LoadStats {
        int count = 0;
        long violations = 0;
        long totalTime = 0;
        double violationPercentage = 0;
        double averageResponseTime = 0;

        void addSample(RequestSample sample) {
            count++;
            totalTime += sample.responseTime;
            if (sample.responseTime > StressTestAnalyzer.RESPONSE_THRESHOLD_MS) {
                violations++;
            }

            if (count > 0) {
                violationPercentage = (violations * 100.0) / count;
                averageResponseTime = totalTime / (double) count;
            }
        }
    }

    private static void saveChartToFile(JFreeChart chart, String filename) {
        try {
            int width = 1024;
            int height = 768;
            File file = new File(filename);
            javax.imageio.ImageIO.write(chart.createBufferedImage(width, height), "png", file);
            System.out.println("Сохранён: " + file.getAbsolutePath());
        } catch (Exception e) {
            System.err.println("Ошибка сохранения " + filename + ": " + e.getMessage());
        }
    }
}