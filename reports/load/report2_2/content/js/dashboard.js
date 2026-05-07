/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 0.0, "KoPercent": 100.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.0, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.0, 500, 1500, "Request"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 440, 440, 100.0, 623.8227272727275, 525, 998, 609.0, 701.9000000000001, 726.0, 844.5899999999999, 3.8745696145683817, 0.8551296219652873, 0.5978339834978558], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Request", 440, 440, 100.0, 623.8227272727275, 525, 998, 609.0, 701.9000000000001, 726.0, 844.5899999999999, 3.8745696145683817, 0.8551296219652873, 0.5978339834978558], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["The operation lasted too long: It took 716 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 592 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 525 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 654 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 644 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 599 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 726 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 639 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 845 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 560 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 612 milliseconds, but should not have lasted longer than 460 milliseconds.", 6, 1.3636363636363635, 1.3636363636363635], "isController": false}, {"data": ["The operation lasted too long: It took 649 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 607 milliseconds, but should not have lasted longer than 460 milliseconds.", 7, 1.5909090909090908, 1.5909090909090908], "isController": false}, {"data": ["The operation lasted too long: It took 664 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 587 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 632 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 582 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 577 milliseconds, but should not have lasted longer than 460 milliseconds.", 6, 1.3636363636363635, 1.3636363636363635], "isController": false}, {"data": ["The operation lasted too long: It took 622 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 741 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 783 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 696 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 617 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 736 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 550 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 642 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 594 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 597 milliseconds, but should not have lasted longer than 460 milliseconds.", 6, 1.3636363636363635, 1.3636363636363635], "isController": false}, {"data": ["The operation lasted too long: It took 609 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 691 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 600 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 671 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 674 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 555 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 575 milliseconds, but should not have lasted longer than 460 milliseconds.", 6, 1.3636363636363635, 1.3636363636363635], "isController": false}, {"data": ["The operation lasted too long: It took 533 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 572 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 619 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 706 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 620 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 748 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 565 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 652 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 610 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 629 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 562 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 681 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 549 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 734 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 713 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 630 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 647 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 827 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 723 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 641 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 584 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 563 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 816 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 559 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 640 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 569 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 553 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 791 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 998 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 574 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 579 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 660 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 621 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 666 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 573 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 714 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 670 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 656 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 627 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 650 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 554 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 923 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 608 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 583 milliseconds, but should not have lasted longer than 460 milliseconds.", 6, 1.3636363636363635, 1.3636363636363635], "isController": false}, {"data": ["The operation lasted too long: It took 602 milliseconds, but should not have lasted longer than 460 milliseconds.", 9, 2.0454545454545454, 2.0454545454545454], "isController": false}, {"data": ["The operation lasted too long: It took 589 milliseconds, but should not have lasted longer than 460 milliseconds.", 6, 1.3636363636363635, 1.3636363636363635], "isController": false}, {"data": ["The operation lasted too long: It took 631 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 724 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 633 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 571 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 588 milliseconds, but should not have lasted longer than 460 milliseconds.", 6, 1.3636363636363635, 1.3636363636363635], "isController": false}, {"data": ["The operation lasted too long: It took 720 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 618 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 675 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 665 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 561 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 546 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 705 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 581 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 593 milliseconds, but should not have lasted longer than 460 milliseconds.", 8, 1.8181818181818181, 1.8181818181818181], "isController": false}, {"data": ["The operation lasted too long: It took 628 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 680 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 611 milliseconds, but should not have lasted longer than 460 milliseconds.", 7, 1.5909090909090908, 1.5909090909090908], "isController": false}, {"data": ["The operation lasted too long: It took 601 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 556 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 638 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 715 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 598 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 725 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 558 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 645 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 603 milliseconds, but should not have lasted longer than 460 milliseconds.", 7, 1.5909090909090908, 1.5909090909090908], "isController": false}, {"data": ["The operation lasted too long: It took 606 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 844 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 799 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 722 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 677 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 529 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 648 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 578 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 616 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 623 milliseconds, but should not have lasted longer than 460 milliseconds.", 7, 1.5909090909090908, 1.5909090909090908], "isController": false}, {"data": ["The operation lasted too long: It took 613 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 591 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 626 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 568 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 687 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 745 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 536 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 655 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 672 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 615 milliseconds, but should not have lasted longer than 460 milliseconds.", 5, 1.1363636363636365, 1.1363636363636365], "isController": false}, {"data": ["The operation lasted too long: It took 585 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 842 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 668 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 770 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 532 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 678 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 709 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 702 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 683 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 689 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 596 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 852 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 604 milliseconds, but should not have lasted longer than 460 milliseconds.", 12, 2.727272727272727, 2.727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 625 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 775 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 682 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 542 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 635 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 699 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 614 milliseconds, but should not have lasted longer than 460 milliseconds.", 8, 1.8181818181818181, 1.8181818181818181], "isController": false}, {"data": ["The operation lasted too long: It took 595 milliseconds, but should not have lasted longer than 460 milliseconds.", 7, 1.5909090909090908, 1.5909090909090908], "isController": false}, {"data": ["The operation lasted too long: It took 786 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 693 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 712 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 707 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 541 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 576 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 659 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 711 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 580 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 701 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 653 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 590 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 698 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 717 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 624 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 760 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 557 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 0.45454545454545453, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 673 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 551 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 692 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 0.22727272727272727, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 586 milliseconds, but should not have lasted longer than 460 milliseconds.", 6, 1.3636363636363635, 1.3636363636363635], "isController": false}, {"data": ["The operation lasted too long: It took 570 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 0.6818181818181818, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 679 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 605 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 0.9090909090909091, 0.9090909090909091], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 440, 440, "The operation lasted too long: It took 604 milliseconds, but should not have lasted longer than 460 milliseconds.", 12, "The operation lasted too long: It took 602 milliseconds, but should not have lasted longer than 460 milliseconds.", 9, "The operation lasted too long: It took 593 milliseconds, but should not have lasted longer than 460 milliseconds.", 8, "The operation lasted too long: It took 614 milliseconds, but should not have lasted longer than 460 milliseconds.", 8, "The operation lasted too long: It took 607 milliseconds, but should not have lasted longer than 460 milliseconds.", 7], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Request", 440, 440, "The operation lasted too long: It took 604 milliseconds, but should not have lasted longer than 460 milliseconds.", 12, "The operation lasted too long: It took 602 milliseconds, but should not have lasted longer than 460 milliseconds.", 9, "The operation lasted too long: It took 593 milliseconds, but should not have lasted longer than 460 milliseconds.", 8, "The operation lasted too long: It took 614 milliseconds, but should not have lasted longer than 460 milliseconds.", 8, "The operation lasted too long: It took 607 milliseconds, but should not have lasted longer than 460 milliseconds.", 7], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
