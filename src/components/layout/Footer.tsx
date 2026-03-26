export function Footer() {
  return (
    <footer className="bg-gray-100 py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍕</span>
            <span className="font-bold">Pizza App</span>
          </div>
          <div className="text-sm text-muted-foreground text-center">
            <p>Доставка пиццы по городу</p>
            <p>Телефон: +7 (999) 123-45-67</p>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Pizza App
          </p>
        </div>
      </div>
    </footer>
  );
}
