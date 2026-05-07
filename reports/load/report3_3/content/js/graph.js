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
        data: {"result": {"minY": 337.0, "minX": 0.0, "maxY": 776.0, "series": [{"data": [[0.0, 337.0], [0.1, 337.0], [0.2, 337.0], [0.3, 341.0], [0.4, 341.0], [0.5, 344.0], [0.6, 344.0], [0.7, 344.0], [0.8, 344.0], [0.9, 344.0], [1.0, 347.0], [1.1, 347.0], [1.2, 347.0], [1.3, 347.0], [1.4, 349.0], [1.5, 349.0], [1.6, 350.0], [1.7, 350.0], [1.8, 350.0], [1.9, 351.0], [2.0, 351.0], [2.1, 352.0], [2.2, 352.0], [2.3, 352.0], [2.4, 352.0], [2.5, 352.0], [2.6, 352.0], [2.7, 352.0], [2.8, 354.0], [2.9, 354.0], [3.0, 355.0], [3.1, 355.0], [3.2, 358.0], [3.3, 358.0], [3.4, 358.0], [3.5, 358.0], [3.6, 358.0], [3.7, 358.0], [3.8, 358.0], [3.9, 360.0], [4.0, 360.0], [4.1, 361.0], [4.2, 361.0], [4.3, 361.0], [4.4, 362.0], [4.5, 362.0], [4.6, 362.0], [4.7, 362.0], [4.8, 362.0], [4.9, 362.0], [5.0, 363.0], [5.1, 363.0], [5.2, 363.0], [5.3, 363.0], [5.4, 363.0], [5.5, 365.0], [5.6, 365.0], [5.7, 366.0], [5.8, 366.0], [5.9, 366.0], [6.0, 366.0], [6.1, 366.0], [6.2, 366.0], [6.3, 366.0], [6.4, 367.0], [6.5, 367.0], [6.6, 367.0], [6.7, 367.0], [6.8, 367.0], [6.9, 367.0], [7.0, 367.0], [7.1, 367.0], [7.2, 367.0], [7.3, 367.0], [7.4, 367.0], [7.5, 367.0], [7.6, 367.0], [7.7, 367.0], [7.8, 367.0], [7.9, 367.0], [8.0, 368.0], [8.1, 368.0], [8.2, 368.0], [8.3, 368.0], [8.4, 368.0], [8.5, 368.0], [8.6, 368.0], [8.7, 368.0], [8.8, 368.0], [8.9, 368.0], [9.0, 368.0], [9.1, 369.0], [9.2, 369.0], [9.3, 369.0], [9.4, 369.0], [9.5, 369.0], [9.6, 370.0], [9.7, 370.0], [9.8, 370.0], [9.9, 370.0], [10.0, 370.0], [10.1, 370.0], [10.2, 370.0], [10.3, 370.0], [10.4, 370.0], [10.5, 370.0], [10.6, 370.0], [10.7, 371.0], [10.8, 371.0], [10.9, 371.0], [11.0, 371.0], [11.1, 371.0], [11.2, 371.0], [11.3, 371.0], [11.4, 371.0], [11.5, 371.0], [11.6, 372.0], [11.7, 372.0], [11.8, 372.0], [11.9, 372.0], [12.0, 372.0], [12.1, 373.0], [12.2, 373.0], [12.3, 373.0], [12.4, 373.0], [12.5, 374.0], [12.6, 374.0], [12.7, 374.0], [12.8, 374.0], [12.9, 374.0], [13.0, 374.0], [13.1, 374.0], [13.2, 374.0], [13.3, 374.0], [13.4, 374.0], [13.5, 374.0], [13.6, 374.0], [13.7, 375.0], [13.8, 375.0], [13.9, 375.0], [14.0, 375.0], [14.1, 375.0], [14.2, 375.0], [14.3, 375.0], [14.4, 375.0], [14.5, 375.0], [14.6, 376.0], [14.7, 376.0], [14.8, 376.0], [14.9, 376.0], [15.0, 376.0], [15.1, 376.0], [15.2, 376.0], [15.3, 376.0], [15.4, 376.0], [15.5, 377.0], [15.6, 377.0], [15.7, 377.0], [15.8, 377.0], [15.9, 377.0], [16.0, 377.0], [16.1, 377.0], [16.2, 378.0], [16.3, 378.0], [16.4, 378.0], [16.5, 378.0], [16.6, 379.0], [16.7, 379.0], [16.8, 379.0], [16.9, 379.0], [17.0, 379.0], [17.1, 379.0], [17.2, 379.0], [17.3, 380.0], [17.4, 380.0], [17.5, 380.0], [17.6, 380.0], [17.7, 380.0], [17.8, 380.0], [17.9, 380.0], [18.0, 381.0], [18.1, 381.0], [18.2, 381.0], [18.3, 381.0], [18.4, 381.0], [18.5, 381.0], [18.6, 381.0], [18.7, 381.0], [18.8, 381.0], [18.9, 381.0], [19.0, 381.0], [19.1, 382.0], [19.2, 382.0], [19.3, 382.0], [19.4, 382.0], [19.5, 382.0], [19.6, 382.0], [19.7, 382.0], [19.8, 382.0], [19.9, 382.0], [20.0, 382.0], [20.1, 382.0], [20.2, 382.0], [20.3, 382.0], [20.4, 382.0], [20.5, 383.0], [20.6, 383.0], [20.7, 383.0], [20.8, 383.0], [20.9, 383.0], [21.0, 383.0], [21.1, 383.0], [21.2, 384.0], [21.3, 384.0], [21.4, 384.0], [21.5, 384.0], [21.6, 384.0], [21.7, 384.0], [21.8, 384.0], [21.9, 384.0], [22.0, 384.0], [22.1, 384.0], [22.2, 384.0], [22.3, 385.0], [22.4, 385.0], [22.5, 385.0], [22.6, 385.0], [22.7, 385.0], [22.8, 385.0], [22.9, 385.0], [23.0, 385.0], [23.1, 385.0], [23.2, 385.0], [23.3, 385.0], [23.4, 385.0], [23.5, 386.0], [23.6, 386.0], [23.7, 386.0], [23.8, 386.0], [23.9, 387.0], [24.0, 387.0], [24.1, 387.0], [24.2, 387.0], [24.3, 387.0], [24.4, 387.0], [24.5, 387.0], [24.6, 387.0], [24.7, 387.0], [24.8, 387.0], [24.9, 387.0], [25.0, 387.0], [25.1, 388.0], [25.2, 388.0], [25.3, 388.0], [25.4, 388.0], [25.5, 388.0], [25.6, 388.0], [25.7, 389.0], [25.8, 389.0], [25.9, 389.0], [26.0, 389.0], [26.1, 389.0], [26.2, 389.0], [26.3, 389.0], [26.4, 389.0], [26.5, 389.0], [26.6, 389.0], [26.7, 389.0], [26.8, 389.0], [26.9, 389.0], [27.0, 389.0], [27.1, 390.0], [27.2, 390.0], [27.3, 390.0], [27.4, 390.0], [27.5, 390.0], [27.6, 390.0], [27.7, 390.0], [27.8, 390.0], [27.9, 390.0], [28.0, 390.0], [28.1, 390.0], [28.2, 390.0], [28.3, 390.0], [28.4, 390.0], [28.5, 390.0], [28.6, 390.0], [28.7, 390.0], [28.8, 390.0], [28.9, 390.0], [29.0, 390.0], [29.1, 390.0], [29.2, 390.0], [29.3, 390.0], [29.4, 390.0], [29.5, 390.0], [29.6, 390.0], [29.7, 390.0], [29.8, 391.0], [29.9, 391.0], [30.0, 391.0], [30.1, 391.0], [30.2, 391.0], [30.3, 391.0], [30.4, 391.0], [30.5, 391.0], [30.6, 391.0], [30.7, 392.0], [30.8, 392.0], [30.9, 392.0], [31.0, 392.0], [31.1, 392.0], [31.2, 392.0], [31.3, 392.0], [31.4, 392.0], [31.5, 392.0], [31.6, 393.0], [31.7, 393.0], [31.8, 393.0], [31.9, 393.0], [32.0, 393.0], [32.1, 393.0], [32.2, 393.0], [32.3, 393.0], [32.4, 393.0], [32.5, 393.0], [32.6, 394.0], [32.7, 394.0], [32.8, 394.0], [32.9, 394.0], [33.0, 394.0], [33.1, 394.0], [33.2, 396.0], [33.3, 396.0], [33.4, 396.0], [33.5, 396.0], [33.6, 396.0], [33.7, 396.0], [33.8, 396.0], [33.9, 396.0], [34.0, 396.0], [34.1, 396.0], [34.2, 396.0], [34.3, 396.0], [34.4, 396.0], [34.5, 396.0], [34.6, 396.0], [34.7, 396.0], [34.8, 396.0], [34.9, 396.0], [35.0, 396.0], [35.1, 396.0], [35.2, 396.0], [35.3, 397.0], [35.4, 397.0], [35.5, 397.0], [35.6, 397.0], [35.7, 397.0], [35.8, 397.0], [35.9, 397.0], [36.0, 397.0], [36.1, 397.0], [36.2, 397.0], [36.3, 397.0], [36.4, 397.0], [36.5, 397.0], [36.6, 397.0], [36.7, 397.0], [36.8, 397.0], [36.9, 398.0], [37.0, 398.0], [37.1, 398.0], [37.2, 398.0], [37.3, 398.0], [37.4, 398.0], [37.5, 398.0], [37.6, 399.0], [37.7, 399.0], [37.8, 399.0], [37.9, 399.0], [38.0, 399.0], [38.1, 399.0], [38.2, 399.0], [38.3, 399.0], [38.4, 399.0], [38.5, 400.0], [38.6, 400.0], [38.7, 400.0], [38.8, 400.0], [38.9, 400.0], [39.0, 400.0], [39.1, 400.0], [39.2, 400.0], [39.3, 400.0], [39.4, 400.0], [39.5, 400.0], [39.6, 400.0], [39.7, 400.0], [39.8, 400.0], [39.9, 400.0], [40.0, 400.0], [40.1, 401.0], [40.2, 401.0], [40.3, 401.0], [40.4, 401.0], [40.5, 401.0], [40.6, 401.0], [40.7, 402.0], [40.8, 402.0], [40.9, 402.0], [41.0, 402.0], [41.1, 402.0], [41.2, 402.0], [41.3, 402.0], [41.4, 402.0], [41.5, 402.0], [41.6, 402.0], [41.7, 402.0], [41.8, 402.0], [41.9, 402.0], [42.0, 402.0], [42.1, 402.0], [42.2, 402.0], [42.3, 402.0], [42.4, 402.0], [42.5, 402.0], [42.6, 403.0], [42.7, 403.0], [42.8, 403.0], [42.9, 403.0], [43.0, 403.0], [43.1, 403.0], [43.2, 404.0], [43.3, 404.0], [43.4, 404.0], [43.5, 404.0], [43.6, 404.0], [43.7, 404.0], [43.8, 404.0], [43.9, 404.0], [44.0, 404.0], [44.1, 404.0], [44.2, 404.0], [44.3, 404.0], [44.4, 405.0], [44.5, 405.0], [44.6, 405.0], [44.7, 405.0], [44.8, 405.0], [44.9, 405.0], [45.0, 405.0], [45.1, 405.0], [45.2, 405.0], [45.3, 405.0], [45.4, 405.0], [45.5, 405.0], [45.6, 405.0], [45.7, 406.0], [45.8, 406.0], [45.9, 406.0], [46.0, 406.0], [46.1, 406.0], [46.2, 406.0], [46.3, 406.0], [46.4, 406.0], [46.5, 406.0], [46.6, 406.0], [46.7, 406.0], [46.8, 406.0], [46.9, 406.0], [47.0, 406.0], [47.1, 407.0], [47.2, 407.0], [47.3, 407.0], [47.4, 407.0], [47.5, 407.0], [47.6, 407.0], [47.7, 407.0], [47.8, 407.0], [47.9, 407.0], [48.0, 407.0], [48.1, 407.0], [48.2, 407.0], [48.3, 407.0], [48.4, 407.0], [48.5, 407.0], [48.6, 407.0], [48.7, 408.0], [48.8, 408.0], [48.9, 408.0], [49.0, 408.0], [49.1, 408.0], [49.2, 408.0], [49.3, 408.0], [49.4, 409.0], [49.5, 409.0], [49.6, 409.0], [49.7, 409.0], [49.8, 410.0], [49.9, 410.0], [50.0, 410.0], [50.1, 410.0], [50.2, 410.0], [50.3, 410.0], [50.4, 410.0], [50.5, 411.0], [50.6, 411.0], [50.7, 412.0], [50.8, 412.0], [50.9, 412.0], [51.0, 412.0], [51.1, 412.0], [51.2, 413.0], [51.3, 413.0], [51.4, 413.0], [51.5, 413.0], [51.6, 413.0], [51.7, 413.0], [51.8, 413.0], [51.9, 413.0], [52.0, 413.0], [52.1, 413.0], [52.2, 413.0], [52.3, 414.0], [52.4, 414.0], [52.5, 414.0], [52.6, 414.0], [52.7, 414.0], [52.8, 414.0], [52.9, 414.0], [53.0, 414.0], [53.1, 414.0], [53.2, 414.0], [53.3, 414.0], [53.4, 414.0], [53.5, 414.0], [53.6, 414.0], [53.7, 414.0], [53.8, 414.0], [53.9, 415.0], [54.0, 415.0], [54.1, 415.0], [54.2, 415.0], [54.3, 415.0], [54.4, 415.0], [54.5, 415.0], [54.6, 416.0], [54.7, 416.0], [54.8, 416.0], [54.9, 416.0], [55.0, 416.0], [55.1, 416.0], [55.2, 416.0], [55.3, 416.0], [55.4, 416.0], [55.5, 417.0], [55.6, 417.0], [55.7, 418.0], [55.8, 418.0], [55.9, 418.0], [56.0, 418.0], [56.1, 418.0], [56.2, 418.0], [56.3, 418.0], [56.4, 418.0], [56.5, 418.0], [56.6, 418.0], [56.7, 418.0], [56.8, 418.0], [56.9, 419.0], [57.0, 419.0], [57.1, 419.0], [57.2, 419.0], [57.3, 420.0], [57.4, 420.0], [57.5, 420.0], [57.6, 420.0], [57.7, 420.0], [57.8, 420.0], [57.9, 420.0], [58.0, 421.0], [58.1, 421.0], [58.2, 421.0], [58.3, 421.0], [58.4, 421.0], [58.5, 421.0], [58.6, 421.0], [58.7, 421.0], [58.8, 421.0], [58.9, 421.0], [59.0, 421.0], [59.1, 421.0], [59.2, 421.0], [59.3, 421.0], [59.4, 421.0], [59.5, 421.0], [59.6, 421.0], [59.7, 421.0], [59.8, 421.0], [59.9, 421.0], [60.0, 421.0], [60.1, 421.0], [60.2, 421.0], [60.3, 421.0], [60.4, 421.0], [60.5, 421.0], [60.6, 421.0], [60.7, 422.0], [60.8, 422.0], [60.9, 422.0], [61.0, 422.0], [61.1, 422.0], [61.2, 422.0], [61.3, 422.0], [61.4, 422.0], [61.5, 422.0], [61.6, 422.0], [61.7, 422.0], [61.8, 422.0], [61.9, 423.0], [62.0, 423.0], [62.1, 424.0], [62.2, 424.0], [62.3, 424.0], [62.4, 424.0], [62.5, 424.0], [62.6, 424.0], [62.7, 424.0], [62.8, 424.0], [62.9, 424.0], [63.0, 425.0], [63.1, 425.0], [63.2, 426.0], [63.3, 426.0], [63.4, 426.0], [63.5, 426.0], [63.6, 426.0], [63.7, 427.0], [63.8, 427.0], [63.9, 427.0], [64.0, 427.0], [64.1, 428.0], [64.2, 428.0], [64.3, 428.0], [64.4, 429.0], [64.5, 429.0], [64.6, 429.0], [64.7, 429.0], [64.8, 429.0], [64.9, 429.0], [65.0, 429.0], [65.1, 429.0], [65.2, 429.0], [65.3, 429.0], [65.4, 429.0], [65.5, 430.0], [65.6, 430.0], [65.7, 430.0], [65.8, 430.0], [65.9, 430.0], [66.0, 430.0], [66.1, 430.0], [66.2, 431.0], [66.3, 431.0], [66.4, 431.0], [66.5, 431.0], [66.6, 432.0], [66.7, 432.0], [66.8, 432.0], [66.9, 432.0], [67.0, 432.0], [67.1, 432.0], [67.2, 432.0], [67.3, 433.0], [67.4, 433.0], [67.5, 433.0], [67.6, 433.0], [67.7, 433.0], [67.8, 433.0], [67.9, 433.0], [68.0, 434.0], [68.1, 434.0], [68.2, 434.0], [68.3, 434.0], [68.4, 434.0], [68.5, 434.0], [68.6, 434.0], [68.7, 435.0], [68.8, 435.0], [68.9, 436.0], [69.0, 436.0], [69.1, 436.0], [69.2, 436.0], [69.3, 436.0], [69.4, 436.0], [69.5, 436.0], [69.6, 437.0], [69.7, 437.0], [69.8, 437.0], [69.9, 437.0], [70.0, 437.0], [70.1, 438.0], [70.2, 438.0], [70.3, 439.0], [70.4, 439.0], [70.5, 439.0], [70.6, 439.0], [70.7, 439.0], [70.8, 439.0], [70.9, 439.0], [71.0, 439.0], [71.1, 439.0], [71.2, 440.0], [71.3, 440.0], [71.4, 440.0], [71.5, 440.0], [71.6, 440.0], [71.7, 440.0], [71.8, 440.0], [71.9, 440.0], [72.0, 440.0], [72.1, 440.0], [72.2, 440.0], [72.3, 442.0], [72.4, 442.0], [72.5, 442.0], [72.6, 442.0], [72.7, 442.0], [72.8, 443.0], [72.9, 443.0], [73.0, 443.0], [73.1, 443.0], [73.2, 443.0], [73.3, 443.0], [73.4, 443.0], [73.5, 444.0], [73.6, 444.0], [73.7, 444.0], [73.8, 444.0], [73.9, 444.0], [74.0, 444.0], [74.1, 445.0], [74.2, 445.0], [74.3, 445.0], [74.4, 445.0], [74.5, 445.0], [74.6, 446.0], [74.7, 446.0], [74.8, 446.0], [74.9, 446.0], [75.0, 446.0], [75.1, 447.0], [75.2, 447.0], [75.3, 447.0], [75.4, 447.0], [75.5, 447.0], [75.6, 447.0], [75.7, 447.0], [75.8, 447.0], [75.9, 447.0], [76.0, 448.0], [76.1, 448.0], [76.2, 448.0], [76.3, 448.0], [76.4, 448.0], [76.5, 448.0], [76.6, 448.0], [76.7, 448.0], [76.8, 448.0], [76.9, 448.0], [77.0, 448.0], [77.1, 449.0], [77.2, 449.0], [77.3, 450.0], [77.4, 450.0], [77.5, 450.0], [77.6, 450.0], [77.7, 450.0], [77.8, 451.0], [77.9, 451.0], [78.0, 451.0], [78.1, 451.0], [78.2, 452.0], [78.3, 452.0], [78.4, 452.0], [78.5, 453.0], [78.6, 453.0], [78.7, 454.0], [78.8, 454.0], [78.9, 454.0], [79.0, 454.0], [79.1, 455.0], [79.2, 455.0], [79.3, 455.0], [79.4, 455.0], [79.5, 455.0], [79.6, 455.0], [79.7, 455.0], [79.8, 456.0], [79.9, 456.0], [80.0, 456.0], [80.1, 457.0], [80.2, 457.0], [80.3, 457.0], [80.4, 457.0], [80.5, 457.0], [80.6, 457.0], [80.7, 458.0], [80.8, 458.0], [80.9, 458.0], [81.0, 459.0], [81.1, 459.0], [81.2, 459.0], [81.3, 459.0], [81.4, 459.0], [81.5, 459.0], [81.6, 461.0], [81.7, 461.0], [81.8, 461.0], [81.9, 461.0], [82.0, 461.0], [82.1, 464.0], [82.2, 464.0], [82.3, 464.0], [82.4, 464.0], [82.5, 464.0], [82.6, 465.0], [82.7, 465.0], [82.8, 466.0], [82.9, 466.0], [83.0, 466.0], [83.1, 466.0], [83.2, 466.0], [83.3, 466.0], [83.4, 466.0], [83.5, 466.0], [83.6, 466.0], [83.7, 467.0], [83.8, 467.0], [83.9, 470.0], [84.0, 470.0], [84.1, 471.0], [84.2, 471.0], [84.3, 471.0], [84.4, 471.0], [84.5, 471.0], [84.6, 472.0], [84.7, 472.0], [84.8, 472.0], [84.9, 472.0], [85.0, 472.0], [85.1, 473.0], [85.2, 473.0], [85.3, 473.0], [85.4, 473.0], [85.5, 473.0], [85.6, 473.0], [85.7, 474.0], [85.8, 474.0], [85.9, 474.0], [86.0, 474.0], [86.1, 474.0], [86.2, 474.0], [86.3, 474.0], [86.4, 475.0], [86.5, 475.0], [86.6, 475.0], [86.7, 475.0], [86.8, 475.0], [86.9, 476.0], [87.0, 476.0], [87.1, 477.0], [87.2, 477.0], [87.3, 477.0], [87.4, 477.0], [87.5, 477.0], [87.6, 479.0], [87.7, 479.0], [87.8, 480.0], [87.9, 480.0], [88.0, 481.0], [88.1, 481.0], [88.2, 481.0], [88.3, 481.0], [88.4, 481.0], [88.5, 481.0], [88.6, 481.0], [88.7, 481.0], [88.8, 481.0], [88.9, 482.0], [89.0, 482.0], [89.1, 484.0], [89.2, 484.0], [89.3, 484.0], [89.4, 484.0], [89.5, 484.0], [89.6, 486.0], [89.7, 486.0], [89.8, 486.0], [89.9, 486.0], [90.0, 486.0], [90.1, 487.0], [90.2, 487.0], [90.3, 487.0], [90.4, 487.0], [90.5, 490.0], [90.6, 490.0], [90.7, 491.0], [90.8, 491.0], [90.9, 491.0], [91.0, 493.0], [91.1, 493.0], [91.2, 493.0], [91.3, 493.0], [91.4, 493.0], [91.5, 493.0], [91.6, 497.0], [91.7, 497.0], [91.8, 497.0], [91.9, 498.0], [92.0, 498.0], [92.1, 500.0], [92.2, 500.0], [92.3, 501.0], [92.4, 501.0], [92.5, 501.0], [92.6, 501.0], [92.7, 501.0], [92.8, 502.0], [92.9, 502.0], [93.0, 503.0], [93.1, 503.0], [93.2, 503.0], [93.3, 503.0], [93.4, 503.0], [93.5, 503.0], [93.6, 503.0], [93.7, 504.0], [93.8, 504.0], [93.9, 504.0], [94.0, 504.0], [94.1, 505.0], [94.2, 505.0], [94.3, 505.0], [94.4, 507.0], [94.5, 507.0], [94.6, 508.0], [94.7, 508.0], [94.8, 508.0], [94.9, 508.0], [95.0, 508.0], [95.1, 510.0], [95.2, 510.0], [95.3, 511.0], [95.4, 511.0], [95.5, 512.0], [95.6, 512.0], [95.7, 513.0], [95.8, 513.0], [95.9, 513.0], [96.0, 514.0], [96.1, 514.0], [96.2, 518.0], [96.3, 518.0], [96.4, 518.0], [96.5, 518.0], [96.6, 518.0], [96.7, 518.0], [96.8, 518.0], [96.9, 523.0], [97.0, 523.0], [97.1, 524.0], [97.2, 524.0], [97.3, 532.0], [97.4, 532.0], [97.5, 532.0], [97.6, 536.0], [97.7, 536.0], [97.8, 544.0], [97.9, 544.0], [98.0, 546.0], [98.1, 546.0], [98.2, 563.0], [98.3, 563.0], [98.4, 563.0], [98.5, 593.0], [98.6, 593.0], [98.7, 606.0], [98.8, 606.0], [98.9, 633.0], [99.0, 633.0], [99.1, 637.0], [99.2, 637.0], [99.3, 637.0], [99.4, 637.0], [99.5, 637.0], [99.6, 638.0], [99.7, 638.0], [99.8, 776.0], [99.9, 776.0], [100.0, 776.0]], "isOverall": false, "label": "Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 300.0, "maxY": 236.0, "series": [{"data": [[300.0, 169.0], [600.0, 5.0], [700.0, 1.0], [400.0, 236.0], [500.0, 29.0]], "isOverall": false, "label": "Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 700.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 81.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 359.0, "series": [{"data": [[0.0, 359.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 81.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 2.318181818181818, "minX": 1.77703014E12, "maxY": 8.375394321766555, "series": [{"data": [[1.7770302E12, 8.375394321766555], [1.77703014E12, 2.318181818181818], [1.77703026E12, 4.891089108910892]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77703026E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 402.13043478260863, "minX": 1.0, "maxY": 437.1621621621622, "series": [{"data": [[1.0, 409.5], [2.0, 402.46666666666664], [4.0, 425.2758620689655], [8.0, 416.7966101694915], [9.0, 428.6666666666666], [5.0, 437.1621621621622], [10.0, 426.8783783783784], [11.0, 419.81249999999994], [3.0, 402.13043478260863], [6.0, 426.17777777777786], [7.0, 412.3269230769231]], "isOverall": false, "label": "Request", "isController": false}, {"data": [[7.272727272727277, 421.8068181818177]], "isOverall": false, "label": "Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 11.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 57.93333333333333, "minX": 1.77703014E12, "maxY": 1194.0333333333333, "series": [{"data": [[1.7770302E12, 1194.0333333333333], [1.77703014E12, 82.86666666666666], [1.77703026E12, 380.43333333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7770302E12, 834.7666666666667], [1.77703014E12, 57.93333333333333], [1.77703026E12, 265.96666666666664]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77703026E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 390.5909090909091, "minX": 1.77703014E12, "maxY": 424.3154574132493, "series": [{"data": [[1.7770302E12, 424.3154574132493], [1.77703014E12, 390.5909090909091], [1.77703026E12, 420.73267326732673]], "isOverall": false, "label": "Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77703026E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 389.8181818181818, "minX": 1.77703014E12, "maxY": 423.97476340693987, "series": [{"data": [[1.7770302E12, 423.97476340693987], [1.77703014E12, 389.8181818181818], [1.77703026E12, 420.3762376237624]], "isOverall": false, "label": "Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77703026E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 21.363636363636367, "minX": 1.77703014E12, "maxY": 23.930599369085176, "series": [{"data": [[1.7770302E12, 23.930599369085176], [1.77703014E12, 21.363636363636367], [1.77703026E12, 21.871287128712876]], "isOverall": false, "label": "Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77703026E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 337.0, "minX": 1.77703014E12, "maxY": 459.0, "series": [{"data": [[1.7770302E12, 459.0], [1.77703014E12, 453.0], [1.77703026E12, 459.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7770302E12, 341.0], [1.77703014E12, 358.0], [1.77703026E12, 337.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7770302E12, 447.0], [1.77703014E12, 428.9], [1.77703026E12, 434.8]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7770302E12, 458.4], [1.77703014E12, 453.0], [1.77703026E12, 459.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7770302E12, 405.0], [1.77703014E12, 368.5], [1.77703026E12, 398.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7770302E12, 452.0], [1.77703014E12, 451.79999999999995], [1.77703026E12, 443.9]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77703026E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 367.5, "minX": 1.0, "maxY": 501.0, "series": [{"data": [[1.0, 367.5], [2.0, 382.5], [4.0, 398.0], [8.0, 414.0], [5.0, 401.0], [3.0, 386.0], [6.0, 406.5], [7.0, 414.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[1.0, 501.0], [2.0, 499.0], [4.0, 484.0], [8.0, 473.0], [5.0, 477.5], [3.0, 500.0], [6.0, 500.5], [7.0, 487.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 8.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 367.0, "minX": 1.0, "maxY": 501.0, "series": [{"data": [[1.0, 367.0], [2.0, 382.5], [4.0, 398.0], [8.0, 413.0], [5.0, 401.0], [3.0, 385.5], [6.0, 406.0], [7.0, 414.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[1.0, 501.0], [2.0, 499.0], [4.0, 484.0], [8.0, 473.0], [5.0, 477.0], [3.0, 499.0], [6.0, 499.5], [7.0, 487.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 8.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 0.38333333333333336, "minX": 1.77703014E12, "maxY": 5.3, "series": [{"data": [[1.7770302E12, 5.3], [1.77703014E12, 0.38333333333333336], [1.77703026E12, 1.65]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77703026E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.36666666666666664, "minX": 1.77703014E12, "maxY": 5.283333333333333, "series": [{"data": [[1.7770302E12, 5.283333333333333], [1.77703014E12, 0.36666666666666664], [1.77703026E12, 1.6833333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77703026E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.03333333333333333, "minX": 1.77703014E12, "maxY": 4.316666666666666, "series": [{"data": [[1.7770302E12, 0.9666666666666667], [1.77703014E12, 0.03333333333333333], [1.77703026E12, 0.35]], "isOverall": false, "label": "Request-failure", "isController": false}, {"data": [[1.7770302E12, 4.316666666666666], [1.77703014E12, 0.3333333333333333], [1.77703026E12, 1.3333333333333333]], "isOverall": false, "label": "Request-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77703026E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.03333333333333333, "minX": 1.77703014E12, "maxY": 4.316666666666666, "series": [{"data": [[1.7770302E12, 4.316666666666666], [1.77703014E12, 0.3333333333333333], [1.77703026E12, 1.3333333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.7770302E12, 0.9666666666666667], [1.77703014E12, 0.03333333333333333], [1.77703026E12, 0.35]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77703026E12, "title": "Total Transactions Per Second"}},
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

