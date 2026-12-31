ALTER TABLE "bookings" DROP CONSTRAINT "bookings_futsal_slot_date_unique";--> statement-breakpoint
ALTER TABLE "bookings" ADD COLUMN "user_id" integer;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "bookings_active_slot_unique" ON "bookings" USING btree ("futsal_id","time_slot_id","booking_date") WHERE "bookings"."status" = 'booked';