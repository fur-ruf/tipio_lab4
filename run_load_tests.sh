#!/bin/bash

JMETER=jmeter
TEST_PLAN=jmeter/load_test.jmx

for config in 1 2 3
do
  echo "Running config $config"

  $JMETER -n \
    -t $TEST_PLAN \
    -Jconfig=$config \
    -l results/load2/load_config_${config}.csv

done