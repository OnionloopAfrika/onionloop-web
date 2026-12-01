import Button from "../ui/button";
import Input from "../ui/input";
import { ProfileHeader } from "../profile-header";
import Card from "../card";

export function PersonalInfo() {
  return (
    <Card className="flex flex-col gap-[40px] p-[24px] rounded-[12px]   ">
      <ProfileHeader
        title="Personal Information "
        className="flex-col md:flex-row gap-4 justify-between items-start border-b-[#C7C7C7] pb-[24px] border-b"
        subtitle="Update your name and contact details "
        btn={
          <div className="flex gap-[5px] justify-end">
            <Button variant="outline" size="md" className="whitespace-nowrap">
              Save Changes
            </Button>
          </div>
        }
      />

      <div className="w-full space-y-[32px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
          <Input label="First Name" placeholder="Enter first name" />
          <Input label="Last Name" placeholder="Enter last name" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
          <Input label="Email" placeholder="example@email.com" />
          <Input label="Phone Number" placeholder="000000000" />
        </div>

        <div>
          <Input label="Business Name " placeholder="Input Yetty Mama Lounge" />
        </div>

        <div>
          <Input
            label="Business Address"
            placeholder="14 Balogun St, Lagos Island, Lagos"
          />
        </div>
      </div>
    </Card>
  );
}
