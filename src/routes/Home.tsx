import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Phone, Clock, MapPin } from "lucide-react";

const breakfastItems = [
  { name: "Ham, Egg, and Cheese Croissant", price: "$5.25" },
  { name: "Turkey, Egg, and Cheese Croissant", price: "$5.25" },
  { name: "Sausage, Egg, and Cheese Croissant", price: "$5.50" },
  { name: "Bacon, Egg, and Cheese Croissant", price: "$5.50" },
  { name: "Ham, Egg, and Cheese Bagel", price: "$5.25" },
  { name: "Turkey, Egg, and Cheese Bagel", price: "$5.25" },
  { name: "Sausage, Egg, and Cheese Bagel", price: "$5.50" },
  { name: "Bacon, Egg, and Cheese Bagel", price: "$5.50" },
];

const lunchData = {
  frenchRoll: [
    { name: "Ham French Roll", price: "$6.99" },
    { name: "Chicken French Roll", price: "$7.50" },
    { name: "Pastrami French Roll", price: "$6.99" },
    { name: "Tuna French Roll", price: "$7.50" },
  ],
  croissant: [
    { name: "Ham Croissant", price: "$7.99" },
    { name: "Chicken Croissant", price: "$8.50" },
    { name: "Pastrami Croissant", price: "$7.99" },
    { name: "Tuna Croissant", price: "$8.50" },
  ],
  bagel: [
    { name: "Ham Bagel", price: "$7.99" },
    { name: "Chicken Bagel", price: "$8.50" },
    { name: "Pastrami Bagel", price: "$7.99" },
    { name: "Tuna Bagel", price: "$8.50" },
  ],
};

const singleItems = [
  "Vanilla Cake — $1.45",
  "Devil Food — $1.55",
  "Old Fashion — $1.55",
  "Butter Milk — $1.55",
  "Red Velvet — $1.65",
  "French Cruller — $1.55",
  "Muffin — $2.95",
  "Glazed — $1.55",
  "Bar / Twist — $1.55",
  "Jellies — $1.90",
  "Cinnamon Roll — $2.45",
  "Bear Claw — $2.45",
  "Apple Fritter — $2.45",
  "Tiger Tail — $2.45",
  "Butter Croissant — $2.95",
  "Filled Croissant — $2.95",
  "Raisin Croissant — $2.95",
  "Ham & Cheese Croissant — $4.25",
  "Bagel Cream Cheese — $2.95",
];

const dozenItems = [
  "Dozen Regular Mix — $15.75",
  "Dozen Bar / Twist — $16.75",
  "Dozen Donut Holes — $2.75",
];

const hotDrinks = [
  { name: "Hot Coffee", s: "$2.00", m: "$2.35", l: "$2.65" },
  { name: "Hot Tea", s: "$2.00", m: "$2.35", l: "$2.65" },
  { name: "Hot Chocolate", s: "$2.95", m: "$3.50", l: "$3.95" },
  { name: "French Vanilla Cappuccino", s: "$2.95", m: "$3.50", l: "$3.95" },
  { name: "Mocha Cappuccino", s: "$2.95", m: "$3.50", l: "$3.95" },
  { name: "Iced Coffee", s: "$3.75", m: "—", l: "$4.75" },
  { name: "Thai Tea", s: "$3.95", m: "—", l: "$4.95" },
];

const icedTeas = [
  "Thai Iced Tea",
  "Matcha Green Tea",
  "Brown Sugar Milk Tea",
  "Passion Fruit",
  "Pineapple",
];

const smoothies = [
  "Mocha",
  "Java Chip",
  "Caramel",
  "Strawberry",
  "Taro",
  "Coconut",
  "Mango",
  "Passion Fruit",
  "Pineapple",
  "Green Tea",
];

export default function Home() {
  const [callOpen, setCallOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Cash-Only Banner */}
      <div className="bg-primary text-primary-foreground px-4 py-2.5 text-center text-sm font-semibold tracking-wide sticky top-0 z-50 shadow-sm">
        📝 CASH ONLY &nbsp;|&nbsp; Please remember to bring cash for your order!
      </div>

      {/* Navigation */}
      <nav className="sticky top-[41px] z-40 bg-white/95 backdrop-blur border-b border-border shadow-sm">
        <div className="mx-auto max-w-3xl flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-extrabold tracking-tight text-foreground">
            Ms Donuts
          </h1>
          <a href="tel:7142821884">
            <Button className="rounded-full font-bold px-5 py-2 text-sm shadow-md hover:shadow-lg transition-shadow">
              <Phone className="mr-1.5 h-4 w-4" />
              CALL TO ORDER
            </Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-foreground text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{ backgroundImage: "url(/hero-donuts.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 to-foreground/90" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 md:py-24 flex flex-col items-center text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight tracking-tight">
            FRESH DONUTS &amp;<br />SAVORY BREAKFAST CROISSANTS
          </h2>
          <p className="mt-4 text-base md:text-lg text-white/80 max-w-md leading-relaxed">
            Baked fresh daily in Orange, California. Skip the morning rush by
            calling your pre-order in ahead of time!
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full max-w-sm">
            <a href="tel:7142821884" className="flex-1">
              <Button className="w-full rounded-full font-bold text-base py-6 shadow-lg hover:shadow-xl transition-shadow">
                <Phone className="mr-2 h-4 w-4" />
                CALL IN YOUR ORDER
              </Button>
            </a>
            <a href="#full-menu" className="flex-1">
              <Button
                variant="outline"
                className="w-full rounded-full font-bold text-base py-6 border-white text-white hover:bg-white/10 bg-transparent"
              >
                VIEW FULL MENU
              </Button>
            </a>
          </div>
          <Badge
            variant="secondary"
            className="mt-8 bg-white/15 text-white border-white/20 px-5 py-2 text-sm font-semibold rounded-full backdrop-blur"
          >
            <Clock className="mr-1.5 h-4 w-4" />
            Open Early Daily: 4:00 AM – 5:00 PM
          </Badge>
        </div>
      </section>

      {/* Breakfast Sandwiches */}
      <section id="full-menu" className="mx-auto max-w-3xl px-4 py-14">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
            FRESH BREAKFAST SANDWICHES
          </h3>
          <p className="mt-2 text-muted-foreground text-sm">
            Made fresh to order starting at 4:00 AM
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {breakfastItems.map((item) => (
            <Card
              key={item.name}
              className="cursor-pointer hover:shadow-md transition-shadow border-border/60"
              onClick={() => setCallOpen(true)}
            >
              <CardContent className="flex items-center justify-between p-4">
                <span className="text-sm font-semibold text-foreground leading-snug pr-2">
                  {item.name}
                </span>
                <span className="text-sm font-extrabold text-primary whitespace-nowrap">
                  {item.price}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="max-w-3xl mx-auto" />

      {/* Lunch Sandwiches */}
      <section className="mx-auto max-w-3xl px-4 py-14">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
            LUNCH SANDWICHES
          </h3>
          <p className="mt-2 text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
            Served from 10:00 AM – 5:00 PM on your choice of French Roll,
            Croissant, or Bagel. Includes lettuce, tomatoes, onion, pickle,
            cucumber, mayo, and cheese.
          </p>
        </div>
        <Tabs defaultValue="frenchRoll" className="w-full">
          <TabsList className="grid w-full grid-cols-3 rounded-full">
            <TabsTrigger value="frenchRoll" className="rounded-full font-semibold text-sm">
              French Roll
            </TabsTrigger>
            <TabsTrigger value="croissant" className="rounded-full font-semibold text-sm">
              Croissant
            </TabsTrigger>
            <TabsTrigger value="bagel" className="rounded-full font-semibold text-sm">
              Bagel
            </TabsTrigger>
          </TabsList>
          {Object.entries(lunchData).map(([key, items]) => (
            <TabsContent key={key} value={key} className="mt-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {items.map((item) => (
                  <Card
                    key={item.name}
                    className="cursor-pointer hover:shadow-md transition-shadow border-border/60"
                    onClick={() => setCallOpen(true)}
                  >
                    <CardContent className="flex items-center justify-between p-4">
                      <span className="text-sm font-semibold text-foreground leading-snug pr-2">
                        {item.name}
                      </span>
                      <span className="text-sm font-extrabold text-primary whitespace-nowrap">
                        {item.price}
                      </span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      <Separator className="max-w-3xl mx-auto" />

      {/* Donuts & Bakery */}
      <section className="mx-auto max-w-3xl px-4 py-14">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
            DONUTS &amp; SPECIAL DOZENS
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Single Donuts &amp; Pastries
            </h4>
            <div className="space-y-1.5">
              {singleItems.map((item) => (
                <div
                  key={item}
                  className="flex justify-between py-1.5 px-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors text-sm"
                  onClick={() => setCallOpen(true)}
                >
                  <span className="font-semibold text-foreground">
                    {item.split(" — ")[0]}
                  </span>
                  <span className="font-extrabold text-primary">
                    {item.split(" — ")[1]}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Special Dozens
            </h4>
            <div className="space-y-1.5">
              {dozenItems.map((item) => (
                <div
                  key={item}
                  className="flex justify-between py-1.5 px-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors text-sm"
                  onClick={() => setCallOpen(true)}
                >
                  <span className="font-semibold text-foreground">
                    {item.split(" — ")[0]}
                  </span>
                  <span className="font-extrabold text-primary">
                    {item.split(" — ")[1]}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-muted/50 rounded-xl text-xs text-muted-foreground leading-relaxed">
              <span className="font-bold text-foreground block mb-1">
                Dozen Regular Mix
              </span>
              4 cake, 4 raised, 4 bar — a perfect assortment for sharing.
            </div>
          </div>
        </div>
      </section>

      <Separator className="max-w-3xl mx-auto" />

      {/* Drinks */}
      <section className="mx-auto max-w-3xl px-4 py-14">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
            DRINKS, SMOOTHIES &amp; BOBA
          </h3>
        </div>

        {/* Hot & Iced Coffee/Tea */}
        <div className="mb-10">
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground mb-4">
            Hot &amp; Iced Coffee / Tea
          </h4>
          <div className="overflow-x-auto -mx-4 px-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground text-xs uppercase tracking-wider">
                  <th className="text-left py-2 font-extrabold">Drink</th>
                  <th className="text-center py-2 font-extrabold w-16">S</th>
                  <th className="text-center py-2 font-extrabold w-16">M</th>
                  <th className="text-center py-2 font-extrabold w-16">L</th>
                </tr>
              </thead>
              <tbody>
                {hotDrinks.map((d) => (
                  <tr
                    key={d.name}
                    className="border-b border-border/50 hover:bg-muted/30 cursor-pointer transition-colors"
                    onClick={() => setCallOpen(true)}
                  >
                    <td className="py-2.5 font-semibold text-foreground">
                      {d.name}
                    </td>
                    <td className="py-2.5 text-center font-bold text-primary">
                      {d.s}
                    </td>
                    <td className="py-2.5 text-center font-bold text-primary">
                      {d.m}
                    </td>
                    <td className="py-2.5 text-center font-bold text-primary">
                      {d.l}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Premium Bubble Drinks & Smoothies */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Iced Tea Selection
            </h4>
            <p className="text-xs text-muted-foreground mb-3">
              Small $3.95 &nbsp;|&nbsp; Large $4.95
            </p>
            <div className="space-y-1">
              {icedTeas.map((t) => (
                <div
                  key={t}
                  className="py-1.5 px-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors text-sm font-semibold text-foreground"
                  onClick={() => setCallOpen(true)}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground mb-3">
              Gourmet Smoothies
            </h4>
            <p className="text-xs text-muted-foreground mb-3">
              Available in various sizes
            </p>
            <div className="space-y-1">
              {smoothies.map((s) => (
                <div
                  key={s}
                  className="py-1.5 px-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors text-sm font-semibold text-foreground"
                  onClick={() => setCallOpen(true)}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Extra Toppings */}
        <div className="mt-6 p-4 bg-muted/50 rounded-xl">
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground mb-2">
            Extra Toppings — $0.75 each
          </h4>
          <div className="flex flex-wrap gap-2">
            {["Crystal Boba", "Black Boba", "Jelly"].map((t) => (
              <Badge
                key={t}
                variant="outline"
                className="cursor-pointer hover:bg-muted transition-colors text-xs font-semibold"
                onClick={() => setCallOpen(true)}
              >
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Call Popup Dialog */}
      <Dialog open={callOpen} onOpenChange={setCallOpen}>
        <DialogContent className="max-w-sm text-center">
          <DialogHeader>
            <DialogTitle className="text-xl font-extrabold">
              📞 Call Ms Donuts
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground pt-2 leading-relaxed">
              To place your morning pre-order for fast pickup, please call Ms
              Donuts directly at{" "}
              <a
                href="tel:7142821884"
                className="text-primary font-extrabold underline underline-offset-2"
              >
                (714) 282-1884
              </a>
              . Cash only upon arrival!
            </DialogDescription>
          </DialogHeader>
          <a href="tel:7142821884" className="block mt-4">
            <Button className="w-full rounded-full font-bold py-6 text-base shadow-lg">
              <Phone className="mr-2 h-5 w-5" />
              CALL (714) 282-1884
            </Button>
          </a>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-foreground text-white mt-8">
        <div className="mx-auto max-w-3xl px-4 py-10 text-center space-y-3">
          <h4 className="text-xl font-extrabold tracking-tight">Ms Donuts</h4>
          <p className="text-white/70 text-sm">Orange, California</p>
          <div className="flex items-center justify-center gap-1.5 text-white/60 text-sm">
            <MapPin className="h-4 w-4" />
            <span>1602 E Lincoln Ave, Orange, CA 92865</span>
          </div>
          <p className="text-white/50 text-xs">Located in Nohl Plaza</p>
          <Separator className="!border-white/15 max-w-xs mx-auto my-4" />
          <p className="text-white/60 text-sm font-semibold">
            <Clock className="inline h-4 w-4 mr-1" />
            Open Daily from 4:00 AM – 5:00 PM
          </p>
          <p className="text-white/30 text-xs pt-2">
            Cash only. Call ahead to skip the line!
          </p>
        </div>
      </footer>
    </div>
  );
}