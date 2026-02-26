 "use client";

 import { useState } from "react";

 type Flight = {
   id: string;
   airline: string;
   price: string;
   depart: string;
   arrive: string;
 };

 const flights: Flight[] = [
   {
     id: "air-india",
     airline: "Air India",
     price: "₹6500",
     depart: "08:15",
     arrive: "11:10",
   },
   {
     id: "indigo",
     airline: "Indigo",
     price: "₹5800",
     depart: "10:30",
     arrive: "13:05",
   },
   {
     id: "vistara",
     airline: "Vistara",
     price: "₹7200",
     depart: "18:20",
     arrive: "21:00",
   },
 ];

 export default function BookingFlow() {
   const [step, setStep] = useState<1 | 2 | 3>(1);

   const [departureDate, setDepartureDate] = useState("");
   const [returnDate, setReturnDate] = useState("");
   const [travelers, setTravelers] = useState<number>(1);

   const [selectedFlightId, setSelectedFlightId] = useState<string | null>(null);

   const canGoNextFromStep1 =
     departureDate.trim() !== "" &&
     returnDate.trim() !== "" &&
     travelers > 0;

   const canGoNextFromStep2 = !!selectedFlightId;

   const selectedFlight =
     flights.find((f) => f.id === selectedFlightId) || null;

   return (
     <div>
       <div className="max-w-2xl accent-border-left mb-10">
         <h1 className="font-display text-display-md font-semibold text-ink">
           Booking
         </h1>
         <p className="mt-3 text-mute leading-relaxed">
           A simple two-step flow. We&apos;ll ask for dates and travellers, then
           let you pick a flight. Hotel selection comes next.
         </p>
       </div>

       <div className="mb-8 flex items-center gap-3 text-xs text-mute">
         <span
           className={`px-2 py-1 border ${
             step === 1 ? "border-ink text-ink" : "border-ink/20"
           }`}
         >
           Step 1 · Trip details
         </span>
         <span
           className={`px-2 py-1 border ${
             step === 2 ? "border-ink text-ink" : "border-ink/20"
           }`}
         >
           Step 2 · Flights
         </span>
         <span
           className={`px-2 py-1 border ${
             step === 3 ? "border-ink text-ink" : "border-ink/20"
           }`}
         >
           Step 3 · Hotels
         </span>
       </div>

       {step === 1 && (
         <section className="space-y-6 max-w-lg">
           <h2 className="font-display text-xl font-semibold text-ink">
             Step 1 · Trip details
           </h2>
           <div className="grid gap-4 sm:grid-cols-2">
             <div>
               <label
                 htmlFor="departureDate"
                 className="block text-sm font-medium text-ink mb-1"
               >
                 Departure date
               </label>
               <input
                 type="date"
                 id="departureDate"
                 value={departureDate}
                 onChange={(e) => setDepartureDate(e.target.value)}
                 className="w-full border border-ink/20 bg-paper px-3 py-2.5 text-ink text-sm focus:border-accent focus:outline-none"
               />
             </div>
             <div>
               <label
                 htmlFor="returnDate"
                 className="block text-sm font-medium text-ink mb-1"
               >
                 Return date
               </label>
               <input
                 type="date"
                 id="returnDate"
                 value={returnDate}
                 onChange={(e) => setReturnDate(e.target.value)}
                 className="w-full border border-ink/20 bg-paper px-3 py-2.5 text-ink text-sm focus:border-accent focus:outline-none"
               />
             </div>
           </div>

           <div className="max-w-xs">
             <label
               htmlFor="travelers"
               className="block text-sm font-medium text-ink mb-1"
             >
               Number of travellers
             </label>
             <input
               type="number"
               id="travelers"
               min={1}
               value={travelers}
               onChange={(e) =>
                 setTravelers(Math.max(1, Number(e.target.value) || 1))
               }
               className="w-full border border-ink/20 bg-paper px-3 py-2.5 text-ink text-sm focus:border-accent focus:outline-none"
             />
           </div>

           <button
             type="button"
             onClick={() => setStep(2)}
             disabled={!canGoNextFromStep1}
             className="mt-4 border-2 border-ink px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-paper disabled:opacity-50"
           >
             Next · Choose flights
           </button>
         </section>
       )}

       {step === 2 && (
         <section className="space-y-6">
           <h2 className="font-display text-xl font-semibold text-ink">
             Step 2 · Flight selection
           </h2>
           <p className="text-sm text-mute">
             We&apos;ll hold a seat on the option you pick. You can change it
             before final payment.
           </p>

           <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
             {flights.map((flight) => {
               const isSelected = flight.id === selectedFlightId;
               return (
                 <button
                   key={flight.id}
                   type="button"
                   onClick={() => setSelectedFlightId(flight.id)}
                   className={`text-left border px-4 py-3 text-sm bg-paper transition ${
                     isSelected
                       ? "border-accent bg-accent/5"
                       : "border-ink/10 hover:border-accent/60"
                   }`}
                 >
                   <p className="font-display text-base font-semibold text-ink">
                     {flight.airline}
                   </p>
                   <p className="mt-1 text-xs text-mute">
                     {flight.depart} → {flight.arrive}
                   </p>
                   <p className="mt-2 text-sm font-semibold text-ink">
                     {flight.price}
                   </p>
                   <p className="mt-2 inline-block text-xs font-medium text-accent">
                     {isSelected ? "Selected" : "Select this flight"}
                   </p>
                 </button>
               );
             })}
           </div>

           <div className="flex items-center justify-between mt-4 max-w-xl">
             <button
               type="button"
               onClick={() => setStep(1)}
               className="text-sm text-mute hover:text-ink"
             >
               ← Back to dates
             </button>
             <button
               type="button"
               onClick={() => setStep(3)}
               disabled={!canGoNextFromStep2}
               className="border-2 border-ink px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-paper disabled:opacity-50"
             >
               Next · Hotel selection
             </button>
           </div>
         </section>
       )}

       {step === 3 && (
         <section className="space-y-4 max-w-xl">
           <h2 className="font-display text-xl font-semibold text-ink">
             Step 3 · Hotel selection
           </h2>
           <p className="text-sm text-mute leading-relaxed">
             This step is just a placeholder for now. We&apos;d normally show a
             few hotel options here based on your dates and flight.
           </p>
           <div className="border border-ink/10 bg-paper px-4 py-3 text-sm text-mute space-y-1">
             <p>
               <span className="font-semibold text-ink">Departure:</span>{" "}
               {departureDate || "—"}
             </p>
             <p>
               <span className="font-semibold text-ink">Return:</span>{" "}
               {returnDate || "—"}
             </p>
             <p>
               <span className="font-semibold text-ink">Travellers:</span>{" "}
               {travelers}
             </p>
             <p>
               <span className="font-semibold text-ink">Flight:</span>{" "}
               {selectedFlight
                 ? `${selectedFlight.airline} (${selectedFlight.depart} → ${selectedFlight.arrive}, ${selectedFlight.price})`
                 : "—"}
             </p>
           </div>
         </section>
       )}
     </div>
   );
 }

