"use client";

import { notis } from "@/lib/mockdata/notis";
import {
  CautionIcon,
  FilterIcon,
  ReceiptEditIcon,
  SearchIcon,
  ShieldIcon,
  WarningIcon,
} from "../icons/svgs";
import Input from "../ui/input";
import Badge from "../ui/badge";
import Card from "../card";
import { NavTabsList, NavTabsTrigger, Tabs, TabsContent } from "../ui/tabs";
import { SearchInput } from "../ui/search-input";

export function Notis() {
  const renderNotifications = () => (
    <div className="w-full space-y-[16px]">
      {notis.map((items, i) => (
        <Card
          key={i}
          className={`flex items-center justify-between rounded-[12px] p-[12px]  md:p-[24px] ${items.type === "out of stock" ? "!bg-[#e7f6ec]" : "!bg-white"}`}
        >
          <div className="flex flex-col gap-[16px] md:flex-row ">
            {items.type === "out of stock" && (
              <div className="flex h-[24px] w-[24px]  items-center justify-center rounded-[7.74px] bg-[#F2BCBA] md:h-[48px] md:w-[48px]">
                <CautionIcon className="h-[15px] w-[15px] text-[#CB1A14] md:h-[24px] md:w-[24px]" />
              </div>
            )}

            {items.type === "warning" && (
              <div className="flex h-[24px] w-[24px] items-center justify-center rounded-[7.74px] bg-[#FBE2B7] md:h-[48px] md:w-[48px]">
                <WarningIcon className="h-[15px] w-[15px] text-[#DD900D] md:h-[24px] md:w-[24px]" />
              </div>
            )}

            {items.type === "new sale" && (
              <div className="flex h-[24px] w-[24px] items-center justify-center rounded-[7.74px] bg-[#B5E3C4] md:h-[48px] md:w-[48px]">
                <ShieldIcon className="h-[15px] w-[15px] text-[#04802E]  md:h-[24px] md:w-[24px]" />
              </div>
            )}

            {items.type === "inventory" && (
              <div className="flex h-[24px] w-[24px] items-center justify-center rounded-[7.74px] bg-[#E7F6EC] md:h-[48px] md:w-[48px]">
                <ReceiptEditIcon className="h-[15px] w-[15px] text-[#04802E] md:h-[24px] md:w-[24px]" />
              </div>
            )}

            <div className="space-y-2">
              <div className="space-y-2">
                <div className="flex items-center gap-[8px]">
                  <p className="text-[14px] font-[500] text-[#000000] md:text-[16px] md:font-[600]">
                    {items.title}
                  </p>

                  <Badge
                    variant={items.status === "critical" ? "failed" : "pending"}
                    className="hidden  md:inline-flex"
                  >
                    {items.status}
                  </Badge>
                </div>
                <p className="text-[12px] font-[500] text-[#6C6C6C] md:text-[14px]">
                  {items.description}
                </p>
              </div>
              <p className="hidden text-[12px] font-[400] text-[#6C6C6C] md:block">
                {items.time}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-[34px] md:block">
            <p className="text-[10px] font-[400] text-[#6C6C6C] md:hidden">
              {items.time}
            </p>

            {items.type === "out of stock" && (
              <div className="h-[12px] w-[12px] rounded-full bg-[#04907E]" />
            )}
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="space-y-[16px]">
      <div className="flex items-center gap-[16px] px-0 p-1 md:hidden">
        <div className="flex-1  overflow-hidden ">
          <SearchInput />
        </div>
        <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg shadow-sm p-2  hover:bg-gray-50">
          <FilterIcon className="text-gray-500" />
        </button>
      </div>

      <Tabs defaultValue="All">
        <Card className="!p-[16px] mb-[16px]">
          <NavTabsList>
            <NavTabsTrigger value="All">All</NavTabsTrigger>
            <NavTabsTrigger value="Read">Read</NavTabsTrigger>
            <NavTabsTrigger value="Unread">Unread</NavTabsTrigger>
          </NavTabsList>
        </Card>

        <TabsContent value="All">{renderNotifications()}</TabsContent>
        <TabsContent value="Read">{renderNotifications()}</TabsContent>
        <TabsContent value="Unread">{renderNotifications()}</TabsContent>
      </Tabs>
    </div>
  );
}
