"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCartStore } from "@/store/useCartStore";
import { useRouter } from "next/navigation";

const checkoutSchema = z.object({
  name: z.string().min(2, "Введите имя (минимум 2 символа)"),
  phone: z
    .string()
    .regex(/^\+?[0-9]{10,12}$/, "Введите корректный номер телефона"),
  address: z.string().min(5, "Введите адрес доставки (минимум 5 символов)"),
  comment: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice);
  const clearCart = useCartStore((s) => s.clearCart);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutFormData) => {
    try {
      // В реальном проекте здесь будет запись в Supabase:
      // await supabase.from("orders").insert({
      //   customer_name: data.name,
      //   phone: data.phone,
      //   address: data.address,
      //   comment: data.comment,
      //   items: JSON.stringify(items),
      //   total: totalPrice(),
      // });

      console.log("Order:", { ...data, items, total: totalPrice() });
      clearCart();
      router.push("/success");
    } catch (error) {
      console.error("Ошибка при оформлении заказа:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Имя</Label>
          <Input
            id="name"
            placeholder="Ваше имя"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="phone">Телефон</Label>
          <Input
            id="phone"
            placeholder="+79991234567"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-sm text-destructive mt-1">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="address">Адрес доставки</Label>
          <Input
            id="address"
            placeholder="Улица, дом, квартира"
            {...register("address")}
          />
          {errors.address && (
            <p className="text-sm text-destructive mt-1">
              {errors.address.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="comment">Комментарий</Label>
          <Input
            id="comment"
            placeholder="Пожелания к заказу (необязательно)"
            {...register("comment")}
          />
        </div>
      </div>

      <div className="border rounded-lg p-4 space-y-2">
        <h3 className="font-semibold">Ваш заказ:</h3>
        {items.map((item) => (
          <div key={item.product.id} className="flex justify-between text-sm">
            <span>
              {item.product.name} × {item.quantity}
            </span>
            <span>{item.product.price * item.quantity} ₽</span>
          </div>
        ))}
        <div className="border-t pt-2 flex justify-between font-bold">
          <span>Итого:</span>
          <span>{totalPrice()} ₽</span>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Оформляем..." : "Подтвердить заказ"}
      </Button>
    </form>
  );
}
