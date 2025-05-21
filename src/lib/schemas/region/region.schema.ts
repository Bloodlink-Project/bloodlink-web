import { z } from "zod";
import { User } from "../user/user.schema";
import { DonationCenter } from "../donation-center/donation-center.schema";

// name: str = Field(..., max_length=255, unique=True)
//     code: str = Field(..., max_length=10, unique=True)
//     phone_number: str = Field(..., max_length=20)
//     address: str = Field(..., max_length=255)
//     director_id: uuid.UUID = Field(default=None, foreign_key="bloodbank_users.id")

//     director: "BloodbankUser" = Relationship(
//         back_populates="managed_region",
//         sa_relationship_kwargs={
//             "uselist": False,
//             "foreign_keys": "[Region.director_id]",
//         },
//     )
//     collection_centers: list["CollectionCenter"] = Relationship(back_populates="region")
//     staff: list["BloodbankUser"] = Relationship(
//         back_populates="region",
//         sa_relationship_kwargs={
//             "foreign_keys": "[BloodbankUser.region_id]",
//         },
//     )

//     units: list["BloodUnit"] = Relationship(back_populates="current_bloodbank")
//     current_donations: list["Donation"] = Relationship(
//         back_populates="current_bloodbank"
//     )

export const regionSchema = z.object({
    id: z.string().optional().nullable().default(null),
    name: z.string().min(1, {
        message: 'Please enter role name',
    }),
    code: z.string().min(1, {
        message: 'Please enter role code',
    }),
    phone_number: z.string().min(1, {
        message: 'Please enter role phone number',
    }),
    address: z.string().min(1, {
        message: 'Please enter role address',
    }),
    director_id: z.string().min(1, {
        message: 'Please select director',
    }),
})

export type RegionSchema = z.infer<typeof regionSchema>;

export interface Region {
    id: string;
    name: string;
    code: string;
    phone_number: string;
    address: string;
    director_id: string;
    created_at: string | Date;
    director?: User;
    collection_centers?: DonationCenter[];
    staff?: User[];
}