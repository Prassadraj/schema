import { PgTable,boolean,date,decimal,integer,pgEnum,pgTable,serial,text,timestamp,varchar } from "drizzle-orm/pg-core";


export const passengers=pgTable("passengers",{
    id:serial("id").primaryKey(),
    name:text("name").notNull(),
    phoneNumber: varchar("phone_number", { length: 15 }).notNull(),
    email:text("email").notNull(),
    passPortNumber:varchar("pass_port_number",{length:20}).notNull().unique(),
})
export const locations=pgTable("locations",{
    id:serial("id").primaryKey(),
    city:text("city").notNull(),
    airportName:text("airport_name").notNull(),
    code:text("code").notNull().unique(),
    country:text("country").notNull()
})
export const flights=pgTable("flights",{
    id:serial("id").primaryKey(),
    flightNumber:integer("flight_id").notNull(),
    airline:text("airline").default("Air India"),
    originId:integer("origin_id").references(()=>locations.id),
    destinationId:integer("destination_id").references(()=>locations.id),
    price:integer("price").notNull(),
    flightTime:timestamp("flight_time").notNull(),
    arrivalTime:timestamp("arrival_time").notNull(),
    seatsAvailable:integer("seats_available").notNull()

})

export const booking=pgTable("bookings",{
    id:serial("id").primaryKey() ,
    flightId:integer("flight_id").references(()=>flights.id),
    passengerId:integer("passenger_id").references(()=>passengers.id),
    seatNumber:integer("seat_number").notNull(),
    bookingDate:timestamp("booking_date").defaultNow().notNull(),
    paymentStatus:boolean("payment_status").notNull().default(false)

})