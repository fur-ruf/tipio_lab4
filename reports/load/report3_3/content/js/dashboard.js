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

    var data = {"OkPercent": 81.5909090909091, "KoPercent": 18.40909090909091};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.8159090909090909, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.8159090909090909, 500, 1500, "Request"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 440, 81, 18.40909090909091, 421.8068181818177, 337, 776, 410.0, 486.90000000000003, 509.9, 635.3599999999999, 3.8817820908689895, 0.8567214380238201, 0.5989468460520512], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Request", 440, 81, 18.40909090909091, 421.8068181818177, 337, 776, 410.0, 486.90000000000003, 509.9, 635.3599999999999, 3.8817820908689895, 0.8567214380238201, 0.5989468460520512], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["The operation lasted too long: It took 633 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 484 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 474 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 3.7037037037037037, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 546 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 514 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 593 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 503 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 3.7037037037037037, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 473 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 3.7037037037037037, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 638 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 479 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 524 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 475 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 606 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 523 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 513 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 482 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 510 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 465 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 501 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 504 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 472 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 507 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 536 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 466 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 4.938271604938271, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 511 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 487 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 776 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 470 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 532 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 498 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 477 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 491 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 471 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 563 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 497 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 476 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 500 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 481 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, 4.938271604938271, 0.9090909090909091], "isController": false}, {"data": ["The operation lasted too long: It took 502 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 544 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 461 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 508 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 486 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 505 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 480 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 637 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 518 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 3.7037037037037037, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 490 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 464 milliseconds, but should not have lasted longer than 460 milliseconds.", 2, 2.4691358024691357, 0.45454545454545453], "isController": false}, {"data": ["The operation lasted too long: It took 467 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}, {"data": ["The operation lasted too long: It took 493 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, 3.7037037037037037, 0.6818181818181818], "isController": false}, {"data": ["The operation lasted too long: It took 512 milliseconds, but should not have lasted longer than 460 milliseconds.", 1, 1.2345679012345678, 0.22727272727272727], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 440, 81, "The operation lasted too long: It took 466 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, "The operation lasted too long: It took 481 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, "The operation lasted too long: It took 474 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, "The operation lasted too long: It took 503 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, "The operation lasted too long: It took 473 milliseconds, but should not have lasted longer than 460 milliseconds.", 3], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Request", 440, 81, "The operation lasted too long: It took 466 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, "The operation lasted too long: It took 481 milliseconds, but should not have lasted longer than 460 milliseconds.", 4, "The operation lasted too long: It took 474 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, "The operation lasted too long: It took 503 milliseconds, but should not have lasted longer than 460 milliseconds.", 3, "The operation lasted too long: It took 473 milliseconds, but should not have lasted longer than 460 milliseconds.", 3], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
