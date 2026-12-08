/**
 * Tag Production: add to each customer's tracker Code.gs.
 *
 * Gives your Tag STL Generator the customer's tag list and Company Info tab at
 *   <their /exec link>?action=labels&key=<their key>
 * It only reads; it never changes the sheet.
 *
 * Setup (once per customer):
 *  1. Paste labelsData_() and labelsResponse_() below into Code.gs.
 *  2. In doGet(e), next to the line that handles action "tag", add:
 *        if (action === 'labels') return labelsResponse_(e);
 *     (use whatever variable name your doGet uses for the action)
 *  3. Project Settings (gear icon) > Script Properties > Add script property:
 *        Property: LABELS_KEY    Value: a long random string you make up
 *  4. Deploy > Manage deployments > pencil icon > Version: New version > Deploy.
 *     Updating the existing deployment keeps the same /exec link.
 *  5. In the generator, paste the /exec link and the key under "Sheet connection".
 */

function labelsResponse_(e) {
  const want = PropertiesService.getScriptProperties().getProperty('LABELS_KEY');
  const given = (e && e.parameter && e.parameter.key) || '';
  const out = (!want || given !== want)
    ? { error: 'Not authorized' }          // no key set, or wrong key: share nothing
    : labelsData_();
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

function labelsData_() {
  const ss = SpreadsheetApp.getActive();
  const info = ss.getSheetByName('Company Info').getDataRange().getDisplayValues();
  const tags = ss.getSheetByName('Tags').getDataRange().getDisplayValues()
    .slice(1)                                   // skip the header row
    .filter(r => String(r[0]).trim())           // rows with a Tag ID
    .map(r => ({ id: r[0], material: r[2], location: r[3], status: r[4] }));
  return { info: info, tags: tags };
}
