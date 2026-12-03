import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
import assert from "node:assert/strict";
const source = readFileSync("docs/app.js", "utf8");
const validators = source.slice(source.indexOf("function exactKeys("), source.indexOf("const SPANISH_CATEGORIES"));
const validate = input => runInNewContext(validators + "\nvalidate(input);", {input});
for (const path of ["docs/summary.json", "docs/demo.json"]) validate(JSON.parse(readFileSync(path, "utf8")));
const data = JSON.parse(readFileSync("docs/summary.json", "utf8"));
let invalid = structuredClone(data); invalid.country_question = 4;
assert.throws(() => validate(invalid));
invalid = structuredClone(data); invalid.records = [];
assert.throws(() => validate(invalid));
invalid = structuredClone(data); invalid.breakdowns.gender.categories[0].percentage += 1;
assert.throws(() => validate(invalid));
invalid = structuredClone(data); invalid.countries[0].breakdowns.role.categories[0].record_id = "NEVER_PUBLISH";
assert.throws(() => validate(invalid));
// A version-two snapshot remains readable during cache rollover.
const v2 = structuredClone(data);
v2.schema_version = 2;
delete v2.breakdowns.hiv_care;
for (const country of v2.countries) delete country.breakdowns.hiv_care;
validate(v2);
invalid = structuredClone(data); delete invalid.breakdowns.hiv_care;
assert.throws(() => validate(invalid));
invalid = structuredClone(data); invalid.countries[0].breakdowns.hiv_care.categories[0].count++;
assert.throws(() => validate(invalid));
// A version-one snapshot remains readable during cache rollover.
const old = structuredClone(data);
old.schema_version = 1;
delete old.country_question;
delete old.breakdowns;
for (const country of old.countries) delete country.breakdowns;
validate(old);
console.log("Browser payload schema, percentage and disclosure-boundary tests passed.");

const textEnd = source.indexOf('const $ =');
const translations = runInNewContext(source.slice(0, textEnd) + '\nTEXT;');
for (const locale of ['en', 'es', 'fr', 'ar']) {
  assert.deepEqual(Object.keys(translations[locale]).sort(), Object.keys(translations.en).sort());
  for (const [key, value] of Object.entries(translations[locale])) {
    assert.ok(value, locale + ': ' + key);
  }
  for (const key of ['gender', 'role', 'facility', 'hiv_care', 'language']) assert.ok(translations[locale].breakdownTitles[key]);
}
assert.match(source, /documentElement.dir = language === "ar" \? "rtl" : "ltr"/);
console.log('Four-language interface keys and Arabic direction checks passed.');
