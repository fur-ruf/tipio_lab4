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
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 525.0, "minX": 0.0, "maxY": 998.0, "series": [{"data": [[0.0, 525.0], [0.1, 525.0], [0.2, 525.0], [0.3, 529.0], [0.4, 529.0], [0.5, 532.0], [0.6, 532.0], [0.7, 533.0], [0.8, 533.0], [0.9, 533.0], [1.0, 536.0], [1.1, 536.0], [1.2, 541.0], [1.3, 541.0], [1.4, 542.0], [1.5, 542.0], [1.6, 546.0], [1.7, 546.0], [1.8, 546.0], [1.9, 546.0], [2.0, 546.0], [2.1, 546.0], [2.2, 546.0], [2.3, 549.0], [2.4, 549.0], [2.5, 550.0], [2.6, 550.0], [2.7, 550.0], [2.8, 551.0], [2.9, 551.0], [3.0, 553.0], [3.1, 553.0], [3.2, 553.0], [3.3, 553.0], [3.4, 553.0], [3.5, 553.0], [3.6, 553.0], [3.7, 554.0], [3.8, 554.0], [3.9, 555.0], [4.0, 555.0], [4.1, 556.0], [4.2, 556.0], [4.3, 556.0], [4.4, 557.0], [4.5, 557.0], [4.6, 557.0], [4.7, 557.0], [4.8, 558.0], [4.9, 558.0], [5.0, 559.0], [5.1, 559.0], [5.2, 559.0], [5.3, 560.0], [5.4, 560.0], [5.5, 560.0], [5.6, 560.0], [5.7, 560.0], [5.8, 560.0], [5.9, 560.0], [6.0, 561.0], [6.1, 561.0], [6.2, 562.0], [6.3, 562.0], [6.4, 562.0], [6.5, 562.0], [6.6, 562.0], [6.7, 562.0], [6.8, 562.0], [6.9, 562.0], [7.0, 562.0], [7.1, 562.0], [7.2, 562.0], [7.3, 563.0], [7.4, 563.0], [7.5, 565.0], [7.6, 565.0], [7.7, 565.0], [7.8, 565.0], [7.9, 565.0], [8.0, 568.0], [8.1, 568.0], [8.2, 568.0], [8.3, 568.0], [8.4, 568.0], [8.5, 569.0], [8.6, 569.0], [8.7, 569.0], [8.8, 569.0], [8.9, 570.0], [9.0, 570.0], [9.1, 570.0], [9.2, 570.0], [9.3, 570.0], [9.4, 570.0], [9.5, 570.0], [9.6, 571.0], [9.7, 571.0], [9.8, 571.0], [9.9, 571.0], [10.0, 571.0], [10.1, 571.0], [10.2, 571.0], [10.3, 571.0], [10.4, 571.0], [10.5, 572.0], [10.6, 572.0], [10.7, 573.0], [10.8, 573.0], [10.9, 573.0], [11.0, 573.0], [11.1, 573.0], [11.2, 573.0], [11.3, 573.0], [11.4, 574.0], [11.5, 574.0], [11.6, 574.0], [11.7, 574.0], [11.8, 574.0], [11.9, 574.0], [12.0, 574.0], [12.1, 574.0], [12.2, 574.0], [12.3, 574.0], [12.4, 574.0], [12.5, 575.0], [12.6, 575.0], [12.7, 575.0], [12.8, 575.0], [12.9, 575.0], [13.0, 575.0], [13.1, 575.0], [13.2, 575.0], [13.3, 575.0], [13.4, 575.0], [13.5, 575.0], [13.6, 575.0], [13.7, 575.0], [13.8, 575.0], [13.9, 576.0], [14.0, 576.0], [14.1, 576.0], [14.2, 576.0], [14.3, 576.0], [14.4, 577.0], [14.5, 577.0], [14.6, 577.0], [14.7, 577.0], [14.8, 577.0], [14.9, 577.0], [15.0, 577.0], [15.1, 577.0], [15.2, 577.0], [15.3, 577.0], [15.4, 577.0], [15.5, 577.0], [15.6, 577.0], [15.7, 578.0], [15.8, 578.0], [15.9, 578.0], [16.0, 579.0], [16.1, 579.0], [16.2, 579.0], [16.3, 579.0], [16.4, 579.0], [16.5, 579.0], [16.6, 579.0], [16.7, 579.0], [16.8, 579.0], [16.9, 579.0], [17.0, 579.0], [17.1, 580.0], [17.2, 580.0], [17.3, 580.0], [17.4, 580.0], [17.5, 580.0], [17.6, 580.0], [17.7, 580.0], [17.8, 580.0], [17.9, 580.0], [18.0, 581.0], [18.1, 581.0], [18.2, 581.0], [18.3, 581.0], [18.4, 581.0], [18.5, 582.0], [18.6, 582.0], [18.7, 582.0], [18.8, 582.0], [18.9, 582.0], [19.0, 582.0], [19.1, 582.0], [19.2, 582.0], [19.3, 582.0], [19.4, 582.0], [19.5, 582.0], [19.6, 583.0], [19.7, 583.0], [19.8, 583.0], [19.9, 583.0], [20.0, 583.0], [20.1, 583.0], [20.2, 583.0], [20.3, 583.0], [20.4, 583.0], [20.5, 583.0], [20.6, 583.0], [20.7, 583.0], [20.8, 583.0], [20.9, 583.0], [21.0, 584.0], [21.1, 584.0], [21.2, 585.0], [21.3, 585.0], [21.4, 585.0], [21.5, 585.0], [21.6, 586.0], [21.7, 586.0], [21.8, 586.0], [21.9, 586.0], [22.0, 586.0], [22.1, 586.0], [22.2, 586.0], [22.3, 586.0], [22.4, 586.0], [22.5, 586.0], [22.6, 586.0], [22.7, 586.0], [22.8, 586.0], [22.9, 586.0], [23.0, 587.0], [23.1, 587.0], [23.2, 587.0], [23.3, 587.0], [23.4, 587.0], [23.5, 587.0], [23.6, 587.0], [23.7, 587.0], [23.8, 587.0], [23.9, 588.0], [24.0, 588.0], [24.1, 588.0], [24.2, 588.0], [24.3, 588.0], [24.4, 588.0], [24.5, 588.0], [24.6, 588.0], [24.7, 588.0], [24.8, 588.0], [24.9, 588.0], [25.0, 588.0], [25.1, 588.0], [25.2, 588.0], [25.3, 589.0], [25.4, 589.0], [25.5, 589.0], [25.6, 589.0], [25.7, 589.0], [25.8, 589.0], [25.9, 589.0], [26.0, 589.0], [26.1, 589.0], [26.2, 589.0], [26.3, 589.0], [26.4, 589.0], [26.5, 589.0], [26.6, 590.0], [26.7, 590.0], [26.8, 590.0], [26.9, 590.0], [27.0, 590.0], [27.1, 591.0], [27.2, 591.0], [27.3, 591.0], [27.4, 591.0], [27.5, 591.0], [27.6, 591.0], [27.7, 591.0], [27.8, 592.0], [27.9, 592.0], [28.0, 592.0], [28.1, 592.0], [28.2, 592.0], [28.3, 592.0], [28.4, 592.0], [28.5, 592.0], [28.6, 592.0], [28.7, 593.0], [28.8, 593.0], [28.9, 593.0], [29.0, 593.0], [29.1, 593.0], [29.2, 593.0], [29.3, 593.0], [29.4, 593.0], [29.5, 593.0], [29.6, 593.0], [29.7, 593.0], [29.8, 593.0], [29.9, 593.0], [30.0, 593.0], [30.1, 593.0], [30.2, 593.0], [30.3, 593.0], [30.4, 593.0], [30.5, 594.0], [30.6, 594.0], [30.7, 594.0], [30.8, 594.0], [30.9, 594.0], [31.0, 594.0], [31.1, 594.0], [31.2, 594.0], [31.3, 594.0], [31.4, 594.0], [31.5, 594.0], [31.6, 595.0], [31.7, 595.0], [31.8, 595.0], [31.9, 595.0], [32.0, 595.0], [32.1, 595.0], [32.2, 595.0], [32.3, 595.0], [32.4, 595.0], [32.5, 595.0], [32.6, 595.0], [32.7, 595.0], [32.8, 595.0], [32.9, 595.0], [33.0, 595.0], [33.1, 595.0], [33.2, 596.0], [33.3, 596.0], [33.4, 596.0], [33.5, 596.0], [33.6, 596.0], [33.7, 596.0], [33.8, 596.0], [33.9, 597.0], [34.0, 597.0], [34.1, 597.0], [34.2, 597.0], [34.3, 597.0], [34.4, 597.0], [34.5, 597.0], [34.6, 597.0], [34.7, 597.0], [34.8, 597.0], [34.9, 597.0], [35.0, 597.0], [35.1, 597.0], [35.2, 597.0], [35.3, 598.0], [35.4, 598.0], [35.5, 598.0], [35.6, 598.0], [35.7, 599.0], [35.8, 599.0], [35.9, 599.0], [36.0, 599.0], [36.1, 599.0], [36.2, 599.0], [36.3, 599.0], [36.4, 599.0], [36.5, 599.0], [36.6, 599.0], [36.7, 599.0], [36.8, 599.0], [36.9, 600.0], [37.0, 600.0], [37.1, 600.0], [37.2, 600.0], [37.3, 600.0], [37.4, 600.0], [37.5, 600.0], [37.6, 600.0], [37.7, 600.0], [37.8, 601.0], [37.9, 601.0], [38.0, 601.0], [38.1, 601.0], [38.2, 601.0], [38.3, 601.0], [38.4, 601.0], [38.5, 601.0], [38.6, 601.0], [38.7, 601.0], [38.8, 601.0], [38.9, 602.0], [39.0, 602.0], [39.1, 602.0], [39.2, 602.0], [39.3, 602.0], [39.4, 602.0], [39.5, 602.0], [39.6, 602.0], [39.7, 602.0], [39.8, 602.0], [39.9, 602.0], [40.0, 602.0], [40.1, 602.0], [40.2, 602.0], [40.3, 602.0], [40.4, 602.0], [40.5, 602.0], [40.6, 602.0], [40.7, 602.0], [40.8, 602.0], [40.9, 602.0], [41.0, 603.0], [41.1, 603.0], [41.2, 603.0], [41.3, 603.0], [41.4, 603.0], [41.5, 603.0], [41.6, 603.0], [41.7, 603.0], [41.8, 603.0], [41.9, 603.0], [42.0, 603.0], [42.1, 603.0], [42.2, 603.0], [42.3, 603.0], [42.4, 603.0], [42.5, 604.0], [42.6, 604.0], [42.7, 604.0], [42.8, 604.0], [42.9, 604.0], [43.0, 604.0], [43.1, 604.0], [43.2, 604.0], [43.3, 604.0], [43.4, 604.0], [43.5, 604.0], [43.6, 604.0], [43.7, 604.0], [43.8, 604.0], [43.9, 604.0], [44.0, 604.0], [44.1, 604.0], [44.2, 604.0], [44.3, 604.0], [44.4, 604.0], [44.5, 604.0], [44.6, 604.0], [44.7, 604.0], [44.8, 604.0], [44.9, 604.0], [45.0, 604.0], [45.1, 604.0], [45.2, 604.0], [45.3, 605.0], [45.4, 605.0], [45.5, 605.0], [45.6, 605.0], [45.7, 605.0], [45.8, 605.0], [45.9, 605.0], [46.0, 605.0], [46.1, 605.0], [46.2, 606.0], [46.3, 606.0], [46.4, 606.0], [46.5, 606.0], [46.6, 606.0], [46.7, 606.0], [46.8, 606.0], [46.9, 607.0], [47.0, 607.0], [47.1, 607.0], [47.2, 607.0], [47.3, 607.0], [47.4, 607.0], [47.5, 607.0], [47.6, 607.0], [47.7, 607.0], [47.8, 607.0], [47.9, 607.0], [48.0, 607.0], [48.1, 607.0], [48.2, 607.0], [48.3, 607.0], [48.4, 607.0], [48.5, 608.0], [48.6, 608.0], [48.7, 608.0], [48.8, 608.0], [48.9, 608.0], [49.0, 608.0], [49.1, 609.0], [49.2, 609.0], [49.3, 609.0], [49.4, 609.0], [49.5, 609.0], [49.6, 609.0], [49.7, 609.0], [49.8, 609.0], [49.9, 609.0], [50.0, 609.0], [50.1, 609.0], [50.2, 609.0], [50.3, 610.0], [50.4, 610.0], [50.5, 611.0], [50.6, 611.0], [50.7, 611.0], [50.8, 611.0], [50.9, 611.0], [51.0, 611.0], [51.1, 611.0], [51.2, 611.0], [51.3, 611.0], [51.4, 611.0], [51.5, 611.0], [51.6, 611.0], [51.7, 611.0], [51.8, 611.0], [51.9, 611.0], [52.0, 611.0], [52.1, 612.0], [52.2, 612.0], [52.3, 612.0], [52.4, 612.0], [52.5, 612.0], [52.6, 612.0], [52.7, 612.0], [52.8, 612.0], [52.9, 612.0], [53.0, 612.0], [53.1, 612.0], [53.2, 612.0], [53.3, 612.0], [53.4, 612.0], [53.5, 613.0], [53.6, 613.0], [53.7, 613.0], [53.8, 613.0], [53.9, 613.0], [54.0, 613.0], [54.1, 613.0], [54.2, 613.0], [54.3, 613.0], [54.4, 614.0], [54.5, 614.0], [54.6, 614.0], [54.7, 614.0], [54.8, 614.0], [54.9, 614.0], [55.0, 614.0], [55.1, 614.0], [55.2, 614.0], [55.3, 614.0], [55.4, 614.0], [55.5, 614.0], [55.6, 614.0], [55.7, 614.0], [55.8, 614.0], [55.9, 614.0], [56.0, 614.0], [56.1, 614.0], [56.2, 615.0], [56.3, 615.0], [56.4, 615.0], [56.5, 615.0], [56.6, 615.0], [56.7, 615.0], [56.8, 615.0], [56.9, 615.0], [57.0, 615.0], [57.1, 615.0], [57.2, 615.0], [57.3, 616.0], [57.4, 616.0], [57.5, 616.0], [57.6, 616.0], [57.7, 616.0], [57.8, 616.0], [57.9, 616.0], [58.0, 616.0], [58.1, 616.0], [58.2, 616.0], [58.3, 616.0], [58.4, 616.0], [58.5, 617.0], [58.6, 617.0], [58.7, 617.0], [58.8, 617.0], [58.9, 617.0], [59.0, 617.0], [59.1, 617.0], [59.2, 617.0], [59.3, 617.0], [59.4, 617.0], [59.5, 617.0], [59.6, 618.0], [59.7, 618.0], [59.8, 618.0], [59.9, 618.0], [60.0, 618.0], [60.1, 618.0], [60.2, 618.0], [60.3, 618.0], [60.4, 618.0], [60.5, 618.0], [60.6, 618.0], [60.7, 619.0], [60.8, 619.0], [60.9, 619.0], [61.0, 619.0], [61.1, 619.0], [61.2, 619.0], [61.3, 619.0], [61.4, 619.0], [61.5, 619.0], [61.6, 620.0], [61.7, 620.0], [61.8, 620.0], [61.9, 620.0], [62.0, 620.0], [62.1, 620.0], [62.2, 620.0], [62.3, 620.0], [62.4, 620.0], [62.5, 620.0], [62.6, 620.0], [62.7, 620.0], [62.8, 621.0], [62.9, 621.0], [63.0, 621.0], [63.1, 621.0], [63.2, 621.0], [63.3, 621.0], [63.4, 621.0], [63.5, 622.0], [63.6, 622.0], [63.7, 622.0], [63.8, 622.0], [63.9, 622.0], [64.0, 622.0], [64.1, 622.0], [64.2, 622.0], [64.3, 622.0], [64.4, 622.0], [64.5, 622.0], [64.6, 623.0], [64.7, 623.0], [64.8, 623.0], [64.9, 623.0], [65.0, 623.0], [65.1, 623.0], [65.2, 623.0], [65.3, 623.0], [65.4, 623.0], [65.5, 623.0], [65.6, 623.0], [65.7, 623.0], [65.8, 623.0], [65.9, 623.0], [66.0, 623.0], [66.1, 623.0], [66.2, 624.0], [66.3, 624.0], [66.4, 624.0], [66.5, 624.0], [66.6, 624.0], [66.7, 624.0], [66.8, 624.0], [66.9, 625.0], [67.0, 625.0], [67.1, 625.0], [67.2, 625.0], [67.3, 625.0], [67.4, 625.0], [67.5, 626.0], [67.6, 626.0], [67.7, 626.0], [67.8, 626.0], [67.9, 626.0], [68.0, 627.0], [68.1, 627.0], [68.2, 627.0], [68.3, 627.0], [68.4, 627.0], [68.5, 628.0], [68.6, 628.0], [68.7, 628.0], [68.8, 628.0], [68.9, 628.0], [69.0, 628.0], [69.1, 628.0], [69.2, 628.0], [69.3, 628.0], [69.4, 629.0], [69.5, 629.0], [69.6, 629.0], [69.7, 629.0], [69.8, 630.0], [69.9, 630.0], [70.0, 631.0], [70.1, 631.0], [70.2, 631.0], [70.3, 632.0], [70.4, 632.0], [70.5, 632.0], [70.6, 632.0], [70.7, 632.0], [70.8, 632.0], [70.9, 632.0], [71.0, 632.0], [71.1, 632.0], [71.2, 633.0], [71.3, 633.0], [71.4, 633.0], [71.5, 633.0], [71.6, 635.0], [71.7, 635.0], [71.8, 635.0], [71.9, 635.0], [72.0, 635.0], [72.1, 635.0], [72.2, 635.0], [72.3, 638.0], [72.4, 638.0], [72.5, 639.0], [72.6, 639.0], [72.7, 639.0], [72.8, 639.0], [72.9, 639.0], [73.0, 640.0], [73.1, 640.0], [73.2, 640.0], [73.3, 640.0], [73.4, 640.0], [73.5, 640.0], [73.6, 640.0], [73.7, 640.0], [73.8, 640.0], [73.9, 641.0], [74.0, 641.0], [74.1, 641.0], [74.2, 641.0], [74.3, 641.0], [74.4, 641.0], [74.5, 641.0], [74.6, 641.0], [74.7, 641.0], [74.8, 642.0], [74.9, 642.0], [75.0, 642.0], [75.1, 642.0], [75.2, 642.0], [75.3, 644.0], [75.4, 644.0], [75.5, 644.0], [75.6, 644.0], [75.7, 644.0], [75.8, 644.0], [75.9, 644.0], [76.0, 645.0], [76.1, 645.0], [76.2, 645.0], [76.3, 645.0], [76.4, 645.0], [76.5, 645.0], [76.6, 645.0], [76.7, 645.0], [76.8, 645.0], [76.9, 647.0], [77.0, 647.0], [77.1, 648.0], [77.2, 648.0], [77.3, 649.0], [77.4, 649.0], [77.5, 649.0], [77.6, 649.0], [77.7, 649.0], [77.8, 649.0], [77.9, 649.0], [78.0, 650.0], [78.1, 650.0], [78.2, 650.0], [78.3, 650.0], [78.4, 650.0], [78.5, 652.0], [78.6, 652.0], [78.7, 653.0], [78.8, 653.0], [78.9, 654.0], [79.0, 654.0], [79.1, 654.0], [79.2, 654.0], [79.3, 654.0], [79.4, 655.0], [79.5, 655.0], [79.6, 655.0], [79.7, 655.0], [79.8, 655.0], [79.9, 655.0], [80.0, 655.0], [80.1, 656.0], [80.2, 656.0], [80.3, 656.0], [80.4, 656.0], [80.5, 659.0], [80.6, 659.0], [80.7, 660.0], [80.8, 660.0], [80.9, 660.0], [81.0, 660.0], [81.1, 660.0], [81.2, 660.0], [81.3, 660.0], [81.4, 664.0], [81.5, 664.0], [81.6, 665.0], [81.7, 665.0], [81.8, 665.0], [81.9, 665.0], [82.0, 665.0], [82.1, 666.0], [82.2, 666.0], [82.3, 668.0], [82.4, 668.0], [82.5, 668.0], [82.6, 670.0], [82.7, 670.0], [82.8, 671.0], [82.9, 671.0], [83.0, 672.0], [83.1, 672.0], [83.2, 673.0], [83.3, 673.0], [83.4, 673.0], [83.5, 673.0], [83.6, 673.0], [83.7, 673.0], [83.8, 673.0], [83.9, 674.0], [84.0, 674.0], [84.1, 674.0], [84.2, 674.0], [84.3, 674.0], [84.4, 675.0], [84.5, 675.0], [84.6, 677.0], [84.7, 677.0], [84.8, 678.0], [84.9, 678.0], [85.0, 678.0], [85.1, 679.0], [85.2, 679.0], [85.3, 679.0], [85.4, 679.0], [85.5, 679.0], [85.6, 679.0], [85.7, 679.0], [85.8, 679.0], [85.9, 679.0], [86.0, 680.0], [86.1, 680.0], [86.2, 680.0], [86.3, 680.0], [86.4, 681.0], [86.5, 681.0], [86.6, 682.0], [86.7, 682.0], [86.8, 682.0], [86.9, 683.0], [87.0, 683.0], [87.1, 687.0], [87.2, 687.0], [87.3, 689.0], [87.4, 689.0], [87.5, 689.0], [87.6, 689.0], [87.7, 689.0], [87.8, 691.0], [87.9, 691.0], [88.0, 692.0], [88.1, 692.0], [88.2, 693.0], [88.3, 693.0], [88.4, 693.0], [88.5, 693.0], [88.6, 693.0], [88.7, 693.0], [88.8, 693.0], [88.9, 693.0], [89.0, 693.0], [89.1, 696.0], [89.2, 696.0], [89.3, 696.0], [89.4, 698.0], [89.5, 698.0], [89.6, 699.0], [89.7, 699.0], [89.8, 701.0], [89.9, 701.0], [90.0, 701.0], [90.1, 702.0], [90.2, 702.0], [90.3, 705.0], [90.4, 705.0], [90.5, 706.0], [90.6, 706.0], [90.7, 707.0], [90.8, 707.0], [90.9, 707.0], [91.0, 709.0], [91.1, 709.0], [91.2, 709.0], [91.3, 709.0], [91.4, 711.0], [91.5, 711.0], [91.6, 711.0], [91.7, 711.0], [91.8, 711.0], [91.9, 711.0], [92.0, 711.0], [92.1, 712.0], [92.2, 712.0], [92.3, 713.0], [92.4, 713.0], [92.5, 713.0], [92.6, 714.0], [92.7, 714.0], [92.8, 715.0], [92.9, 715.0], [93.0, 716.0], [93.1, 716.0], [93.2, 717.0], [93.3, 717.0], [93.4, 717.0], [93.5, 720.0], [93.6, 720.0], [93.7, 720.0], [93.8, 720.0], [93.9, 722.0], [94.0, 722.0], [94.1, 723.0], [94.2, 723.0], [94.3, 723.0], [94.4, 724.0], [94.5, 724.0], [94.6, 725.0], [94.7, 725.0], [94.8, 726.0], [94.9, 726.0], [95.0, 726.0], [95.1, 726.0], [95.2, 726.0], [95.3, 726.0], [95.4, 726.0], [95.5, 734.0], [95.6, 734.0], [95.7, 736.0], [95.8, 736.0], [95.9, 736.0], [96.0, 741.0], [96.1, 741.0], [96.2, 745.0], [96.3, 745.0], [96.4, 748.0], [96.5, 748.0], [96.6, 760.0], [96.7, 760.0], [96.8, 760.0], [96.9, 770.0], [97.0, 770.0], [97.1, 775.0], [97.2, 775.0], [97.3, 783.0], [97.4, 783.0], [97.5, 783.0], [97.6, 786.0], [97.7, 786.0], [97.8, 791.0], [97.9, 791.0], [98.0, 799.0], [98.1, 799.0], [98.2, 816.0], [98.3, 816.0], [98.4, 816.0], [98.5, 827.0], [98.6, 827.0], [98.7, 842.0], [98.8, 842.0], [98.9, 844.0], [99.0, 844.0], [99.1, 845.0], [99.2, 845.0], [99.3, 845.0], [99.4, 852.0], [99.5, 852.0], [99.6, 923.0], [99.7, 923.0], [99.8, 998.0], [99.9, 998.0], [100.0, 998.0]], "isOverall": false, "label": "Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 2.0, "minX": 500.0, "maxY": 233.0, "series": [{"data": [[600.0, 233.0], [700.0, 37.0], [800.0, 6.0], [900.0, 2.0], [500.0, 162.0]], "isOverall": false, "label": "Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 900.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 440.0, "minX": 3.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 440.0, "series": [{"data": [], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 440.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 1.9285714285714286, "minX": 1.77703002E12, "maxY": 8.300330033003293, "series": [{"data": [[1.77703002E12, 1.9285714285714286], [1.77703008E12, 8.300330033003293], [1.77703014E12, 5.414634146341462]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77703014E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 582.625, "minX": 1.0, "maxY": 645.8208955223882, "series": [{"data": [[1.0, 582.625], [2.0, 583.0666666666666], [4.0, 610.3000000000001], [8.0, 642.5172413793105], [9.0, 645.8208955223882], [5.0, 594.7567567567568], [10.0, 640.958904109589], [11.0, 632.8529411764705], [3.0, 582.9090909090908], [6.0, 614.9090909090911], [7.0, 616.0961538461539]], "isOverall": false, "label": "Request", "isController": false}, {"data": [[7.2909090909090954, 623.8227272727275]], "isOverall": false, "label": "Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 11.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 36.86666666666667, "minX": 1.77703002E12, "maxY": 1141.3, "series": [{"data": [[1.77703002E12, 52.733333333333334], [1.77703008E12, 1141.3], [1.77703014E12, 463.3]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.77703002E12, 36.86666666666667], [1.77703008E12, 797.9], [1.77703014E12, 323.9]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77703014E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 573.5714285714286, "minX": 1.77703002E12, "maxY": 634.6303630363038, "series": [{"data": [[1.77703002E12, 573.5714285714286], [1.77703008E12, 634.6303630363038], [1.77703014E12, 602.9186991869918]], "isOverall": false, "label": "Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77703014E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 572.6428571428571, "minX": 1.77703002E12, "maxY": 634.3333333333336, "series": [{"data": [[1.77703002E12, 572.6428571428571], [1.77703008E12, 634.3333333333336], [1.77703014E12, 602.6585365853657]], "isOverall": false, "label": "Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77703014E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 14.785714285714285, "minX": 1.77703002E12, "maxY": 23.851485148514847, "series": [{"data": [[1.77703002E12, 14.785714285714285], [1.77703008E12, 23.851485148514847], [1.77703014E12, 16.569105691056915]], "isOverall": false, "label": "Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77703014E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 1.7976931348623157E308, "minX": 1.7976931348623157E308, "maxY": 4.9E-324, "series": [{"data": [], "isOverall": false, "label": "Max", "isController": false}, {"data": [], "isOverall": false, "label": "Min", "isController": false}, {"data": [], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [], "isOverall": false, "label": "Median", "isController": false}, {"data": [], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 4.9E-324, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 572.5, "minX": 1.0, "maxY": 627.5, "series": [{"data": [[1.0, 572.5], [2.0, 577.5], [4.0, 598.5], [8.0, 616.5], [5.0, 601.0], [3.0, 582.0], [6.0, 627.5], [7.0, 622.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 8.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 572.5, "minX": 1.0, "maxY": 626.5, "series": [{"data": [[1.0, 572.5], [2.0, 577.5], [4.0, 598.5], [8.0, 616.5], [5.0, 601.0], [3.0, 582.0], [6.0, 626.5], [7.0, 622.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 8.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 0.25, "minX": 1.77703002E12, "maxY": 5.083333333333333, "series": [{"data": [[1.77703002E12, 0.25], [1.77703008E12, 5.083333333333333], [1.77703014E12, 2.0]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77703014E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.23333333333333334, "minX": 1.77703002E12, "maxY": 5.05, "series": [{"data": [[1.77703002E12, 0.23333333333333334], [1.77703008E12, 5.05], [1.77703014E12, 2.05]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77703014E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.23333333333333334, "minX": 1.77703002E12, "maxY": 5.05, "series": [{"data": [[1.77703002E12, 0.23333333333333334], [1.77703008E12, 5.05], [1.77703014E12, 2.05]], "isOverall": false, "label": "Request-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77703014E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.23333333333333334, "minX": 1.77703002E12, "maxY": 5.05, "series": [{"data": [], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.77703002E12, 0.23333333333333334], [1.77703008E12, 5.05], [1.77703014E12, 2.05]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77703014E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

