#!/bin/bash
# prep.sh g7 -> builds exp/g7/*.js from exp/g7src with header
g=$1; mkdir -p exp/$g
for f in exp/${g}src/*.js; do cat exp/$g/_head.txt "$f" > exp/$g/$(basename $f); done
