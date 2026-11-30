"use client";

import { useState } from "react";
import Select from "../ui/select";
import { ProfileHeader } from "../profile-header";
import MultiSelect from "../ui/multi-select";
import Textarea from "../ui/textarea";
import Button from "../ui/button";
import Card from "../card";

export function BusinessCategory() {
  const [selectedRole, setSelectedRole] = useState();
  const [selected, setSelected] = useState<string[]>([]);
  const [bio, setBio] = useState("");

  return (
    <Card className="space-y-[40px]  p-[24px] rounded-[12px]">
      <ProfileHeader
        title="Business Category"
        subtitle="Help us tailor your experience"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[32px]">
        <Select
          label="Industry"
          placeholder="Food & Groceries"
          value={selectedRole}
          className="w-full !border !border-[#C7C7C7] !bg-[#F7F7F7]"
          //   onValueChange={setSelectedRole}
          options={[
            { value: "admin", label: "Administrator" },
            { value: "editor", label: "Editor" },
            { value: "viewer", label: "Viewer" },
          ]}
        />

        <MultiSelect
          label="Category"
          options={[
            { value: "react", label: "React" },
            { value: "next", label: "Next.js" },
            { value: "ts", label: "TypeScript" },
          ]}
          value={selected}
          onValueChange={setSelected}
        />
      </div>

      <Textarea
        placeholder="Add more..."
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />

      <Button variant="primary" size="md">
        Save Changes
      </Button>
    </Card>
  );
}
