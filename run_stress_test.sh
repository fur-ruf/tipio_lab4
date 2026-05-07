#!/bin/bash

mkdir -p results/stress reports/stress

jmeter -n -t jmeter/stress_test.jmx \
       -l results/stress1/stress_config3_results.csv \
       -j results/stress1/jmeter_config3.log \
       -e -o reports/stress1/stress_config3_report2

echo "Results: reports/stress/stress_config3_report/index.html"