"use client";

import { inventoryStats } from "@/lib/mockdata/inventory";
import { ProfileHeader } from "../profile-header";
import Button from "../ui/button";
import Badge, { type BadgeVariant } from "../ui/badge";
import { Modal } from "../ui/modal";
import { AddProductForm } from "./add-product-form";
import { Product } from "@/types/inventory/type";
import { DownloadIconSolid, PlusIcon } from "../icons/svgs";
import Card from "../card";

const inventoryStatBadgeVariants: Record<string, BadgeVariant> = {
  "Total products": "active",
  "Low stock items": "open",
  "Out of stock": "failed",
};

export function InventoryStats({
  open,
  setOpen,
  onProductAdded,
  onProductSaved,
}: {
  // controlled by the page, which derives `open` from the URL (?action=add-product)
  open: boolean;
  setOpen: (open: boolean) => void;
  onProductAdded?: (product: Product) => void;
  onProductSaved?: (productName: string) => void;
}) {
  const handleAddProduct = (product: Product) => {
    onProductAdded?.(product);
    setOpen(false);
  };

  return (
    <>
      <div className="space-y-[16px]">
        <ProfileHeader
          className="flex-col md:flex-row gap-4 justify-between items-start border-b-0 pb-[0px]"
          title="Inventory"
          subtitle="Manage your products and stock levels"
          btn={
            <div className="grid grid-cols-2 gap-[20px]">
              <Button
                className="bg-white p-2 font-medium"
                size="md"
                variant="outline"
              >
                <DownloadIconSolid className="" /> Export
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={() => setOpen(true)}
                className="p-2 font-medium"
              >
                <PlusIcon /> Add product
              </Button>
            </div>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-[16px]">
          {inventoryStats.map((stat, i) => {
            const Icon = stat.icon;
            const badgeVariant = inventoryStatBadgeVariants[stat.desc];

            return (
              <Card
                key={i}
                className="bg-white p-[12px] rounded-[8px]  flex flex-col justify-between"
              >
                <div className="flex justify-between items-start">
                  <p className="font-[600] text-[20px] text-[#111827] leading-none tracking-tight font-sans">
                    {stat.figure}
                  </p>

                  <div
                    className={`p-2 rounded-[8px] flex justify-center items-center ${stat.desc === "Total products"
                        ? "bg-[#C2EAD0] text-[#04802E]"
                        : stat.desc === "Low stock items"
                          ? "bg-[#FEF6E7] text-[#DD900D]"
                          : stat.desc === "Out of stock"
                            ? "bg-[#FBEAE9] text-[#CB1A14]"
                            : ""
                      }`}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </div>
                </div>

                <div className="space-y-[8px] mt-auto">
                  <p className="font-[400] text-[12px] text-[#4B5563] font-sans">
                    {stat.desc}
                  </p>

                  {badgeVariant ? (
                    <Badge variant={badgeVariant}>{stat.action}</Badge>
                  ) : (
                    <span>{stat.action}</span>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <Modal
        className="overflow-y-scroll max-h-[90%]"
        open={open}
        onOpenChange={setOpen}
      >
        <div className="">
          <AddProductForm
            onProductAdded={handleAddProduct}
            onProductSaved={onProductSaved}
          />
        </div>
      </Modal>
    </>
  );
}