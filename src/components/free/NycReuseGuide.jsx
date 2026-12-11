import React from 'react';
import { Link } from 'react-router-dom';

export default function NycReuseGuide() {
  return <section className="my-8 rounded-2xl border border-border bg-card p-5 sm:p-8 text-foreground">
    <p className="text-sm font-semibold text-muted-foreground">New York City · Updated December 11, 2026</p>
    <h2 className="mt-2 text-2xl font-bold">A second plan for free stuff in NYC</h2>
    <div className="mt-5 grid gap-6 sm:grid-cols-2 leading-relaxed">
      <div className="space-y-3">
        <h3 className="font-bold text-lg">Picking up across town</h3>
        <p>Before heading out, ask for the nearest cross streets, the pickup window and a current photo. Confirm the item is still available before paying for a ride. Wait for the giver to confirm which item is yours.</p>
        <p>For a dresser, ask whether the drawers come out. Measure the narrowest doorway, stair turn and elevator opening at both ends. Allow space for handles and for the people carrying it.</p>
        <p>Try this message. “I can come between 4 and 5 with a helper. Could you confirm the width with the handles, the floor and whether there’s an elevator? Please let me know if someone gets there first.”</p>
      </div>
      <div className="space-y-3">
        <h3 className="font-bold text-lg">Giving something away</h3>
        <p>List dimensions, condition and stairs in your post. Add a pickup deadline. Keep a backup name and update the listing when the item goes. Check the <a className="underline" href="https://www.cpsc.gov/Recalls">CPSC recall database</a> before passing goods along.</p>
        <p>For usable items, look up a nearby organization on <a className="underline" href="https://www.nyc.gov/assets/donate/site/">donateNYC</a> and confirm what it accepts before traveling.</p>
        <p>If reuse falls through, check <a className="underline" href="https://www.nyc.gov/site/dsny/collection/get-rid-of/furniture-mattresses.page">DSNY furniture rules</a> and your <a className="underline" href="https://www.nyc.gov/assets/dsny/forms/collection-schedule">collection schedule</a>. Wood furniture goes out on a trash-only day. TVs and computers need <a className="underline" href="https://www.nyc.gov/site/dsny/collection/get-rid-of/electronics.page">electronics recycling</a>.</p>
      </div>
    </div>
    <Link to="/guides-selling-vs-giving" className="mt-5 inline-block font-semibold underline">Deciding whether to give it away or sell it?</Link>
  </section>;
}
