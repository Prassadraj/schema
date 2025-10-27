import { PgTable,boolean,date,decimal,integer,pgEnum,pgTable,serial,text,timestamp,varchar } from "drizzle-orm/pg-core";

export const sportsEnum=pgEnum("preferred_sports",["football","cricket","tennis"])

export const users=pgTable("users",{
    id:serial("id").primaryKey(),
    name:varchar("name",{length:30}).notNull(),
    email:varchar("email",{length:50}).notNull(),
    bio:text(),
    preferred_sports:sportsEnum("preferred_sports"),
    createdAt:timestamp().defaultNow()

})

export const turfs=pgTable("turfs",{
    id:serial("id").primaryKey(),
   name:text("name"),
   description:text("description"),
   location:text("location"),
   pricePerHour:decimal("price_per_hour",{precision:10,scale:2}).notNull(),
   imageUrl:text("image_url").array(),
   isAvailable:boolean("is_available").default(true),
   createdAt:timestamp().defaultNow()
})

export const bookings=pgTable("bookings",{
    id:serial("id").primaryKey(),
    turfId:integer("turf_id").references(()=>turfs.id).notNull(),
    userid:integer("user_id").references(()=>users.id),
    date:date("date"),
    startTime:text("start_time").notNull(),
    endTime:varchar("end_time",{length:10}).notNull(),
    totalAmount:decimal("total_amount",{precision:10,scale:2}).notNull(),
    status:text("status").default("pending"),
    createdAt:timestamp("created_at").defaultNow()
})

export const reviews=pgTable("reviews",{
    id:serial("id").primaryKey(),
    turfId:integer("turf_id").references(()=>turfs.id),
    userId:integer("user_id").references(()=>users.id),
    rating:integer("rating").notNull(),
    comment:text("comment"),
    createdAt:timestamp("created_at").defaultNow()

})