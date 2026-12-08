# Tag Production

In-house tool for producing 3D-printed QR material tags for tracker customers.
It pulls a customer's tag IDs from their tracker and builds one print-ready STL per tag.

Each tag is a 2 × 3 in plate, ¼ in thick, with a rounded front edge, two 45° strap slots,
the company name, a QR code that encodes the tag ID, and the ID printed underneath.

## Use

1. Open the site (or open `index.html` from your computer).
2. **Sheet connection**: paste the customer's tracker `/exec` link and their access key.
   Both are saved in your browser only. They are never stored in this repo.
3. The tag list loads. Search by ID, material, location or status to find what you need.
4. Select tags, then **Download selected**: one `.zip` with a separate `.stl` per tag.
   Use the ⤓ button on a row to download a single tag as `.stl`.

**Tag design settings** changes plate size, text, QR and slot dimensions. The defaults
match the original Fusion 360 tag. The strap slot width comes from the customer's
"Banding Width (inch)" row when it is filled in.

## Customer setup (once per customer)

Add the read-only `labels` action to their tracker script.
See [`apps-script/labels-action.gs`](apps-script/labels-action.gs) for the code and steps.
Without the matching key, the action returns nothing.

## Keep out of this repo

This repo is public if it is served with free GitHub Pages. Never commit customer
`/exec` links, access keys, sheet IDs or tag lists here.
