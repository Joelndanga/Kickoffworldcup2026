export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card mt-20">
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-8 md:grid-cols-4 text-sm">
        <div>
          <div className="font-display text-2xl text-foreground">KICKOFF<span className="text-primary">26</span></div>
          <p className="mt-2 text-muted-foreground">The official secondary marketplace for World Cup 2026 tickets.</p>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-foreground">Tickets</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li>Group Stage</li><li>Round of 16</li><li>Quarter Finals</li><li>Final</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-foreground">Help</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li>FAQ</li><li>Buyer Guarantee</li><li><a href="https://wa.me/15412304083?text=Hello%2C%20I%20need%20help%20with%20my%20Kickoff26%20order." target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">WhatsApp Support</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-foreground">Legal</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li>Terms</li><li>Privacy</li><li>Cookies</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © 2026 Kickoff26. Not affiliated with FIFA.
      </div>
    </footer>
  );
}
