import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 p-8">
        <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
        <h1 className="text-3xl font-bold">Спасибо за заказ!</h1>
        <p className="text-muted-foreground max-w-md">
          Ваш заказ принят и будет доставлен в ближайшее время. Мы свяжемся с
          вами для подтверждения.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/80 transition-colors"
        >
          На главную
        </Link>
      </div>
    </div>
  );
}
