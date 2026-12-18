#!/bin/sh
# Reproduce issue #2468 from a local Taskdesk clone using Node.js 24+ and Git 2.45+.
set -eu
repo=$(git -C "${1:?Pass the path to a local Taskdesk clone}" rev-parse --absolute-git-dir)
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT

parent=8f079008e060279e267827d215295bc077b8ee38
merge=a14de099b24f4c8502fe28881c174978ad63b6ad
actual_parent=$(git --no-lazy-fetch -C "$repo" rev-parse "$merge^")
if [ "$actual_parent" != "$parent" ]; then
  echo "Unexpected parent for #3031" >&2
  exit 1
fi

check_revision() {
  commit=$1
  expected=$2
  git --no-lazy-fetch -C "$repo" archive -o "$temp/source.tar" "$commit" server web package.json
  mkdir "$temp/$commit"
  tar -xf "$temp/source.tar" -C "$temp/$commit"
  (
    cd "$temp/$commit"
    TASKDESK_DATA="$PWD/data" node --input-type=module - "$expected" <<'JS'
import assert from 'node:assert/strict';
import { nextCron } from './server/cronzone.ts';

function check(expr, from, zone, expected) {
  assert.equal(nextCron(expr, Date.parse(from), zone), Date.parse(expected), zone + ' at ' + from);
}
const daily = '30 2 * * *';
const la = 'America/Los_Angeles';
check(daily, '2027-03-14T10:05Z', la, process.argv[2]);
check(daily, '2027-03-14T09:59Z', la, '2027-03-14T10:30Z');
check(daily, '2027-03-13T10:05Z', la, '2027-03-13T10:30Z');
check('10,35 2 * * *', '2027-10-02T15:31Z', 'Australia/Lord_Howe', '2027-10-02T15:35Z');
JS
  )
  echo "$commit returned $expected after the Los Angeles jump. All three controls passed."
}

check_revision "$parent" 2027-03-15T09:30Z
check_revision "$merge" 2027-03-14T10:30Z
