#!/bin/bash
echo "Starting generation of all 41 batches..."
for i in {0..40}
do
  echo "========================"
  echo "RUNNING BATCH $i"
  echo "========================"
  node scripts/generate_blogs.mjs $i
  echo "Batch $i completed. Waiting 30 seconds before next batch to prevent rate limits..."
  sleep 30
done
echo "All batches completed successfully!"
