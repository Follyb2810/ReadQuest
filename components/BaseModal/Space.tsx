// "use client";

// import {
//   CreditCard,
//   Landmark,
//   Wallet,
//   Receipt,
// } from "lucide-react";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Label } from "@/components/ui/label";

// export default function CheckoutView() {
//   return (
//     <section className="mx-auto max-w-3xl space-y-6">
//       <div>
//         <h1 className="font-jakarta text-2xl font-bold">Checkout</h1>
//         <p className="text-muted-foreground">
//           Complete your insurance payment.
//         </p>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle>Payment Summary</CardTitle>
//         </CardHeader>

//         <CardContent className="space-y-5">
//           <div className="flex justify-between">
//             <span className="text-muted-foreground">Policy</span>
//             <span className="font-medium">
//               Comprehensive Motor Insurance
//             </span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-muted-foreground">
//               Policy Number
//             </span>
//             <span className="font-medium">
//               POL-2026-000234
//             </span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-muted-foreground">
//               Payment Reference
//             </span>
//             <span className="font-medium">
//               PAY-29384723
//             </span>
//           </div>

//           <div className="border-t pt-5">
//             <div className="flex justify-between">
//               <span className="text-lg font-semibold">
//                 Total
//               </span>

//               <span className="text-2xl font-bold text-primary">
//                 ₦25,000
//               </span>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       <Card>
//         <CardHeader>
//           <CardTitle>Select Payment Method</CardTitle>
//         </CardHeader>

//         <CardContent>
//           <RadioGroup defaultValue="card" className="space-y-3">
//             <Label className="flex cursor-pointer items-center gap-4 rounded-lg border p-4">
//               <RadioGroupItem value="card" />

//               <CreditCard className="h-5 w-5 text-primary" />

//               <div>
//                 <p className="font-medium">Debit / Credit Card</p>
//                 <p className="text-sm text-muted-foreground">
//                   Pay securely using your bank card.
//                 </p>
//               </div>
//             </Label>

//             <Label className="flex cursor-pointer items-center gap-4 rounded-lg border p-4">
//               <RadioGroupItem value="transfer" />

//               <Landmark className="h-5 w-5 text-primary" />

//               <div>
//                 <p className="font-medium">Bank Transfer</p>
//                 <p className="text-sm text-muted-foreground">
//                   Transfer to a virtual account.
//                 </p>
//               </div>
//             </Label>

//             <Label className="flex cursor-pointer items-center gap-4 rounded-lg border p-4">
//               <RadioGroupItem value="wallet" />

//               <Wallet className="h-5 w-5 text-primary" />

//               <div>
//                 <p className="font-medium">Wallet</p>
//                 <p className="text-sm text-muted-foreground">
//                   Pay using your wallet balance.
//                 </p>
//               </div>
//             </Label>
//           </RadioGroup>
//         </CardContent>
//       </Card>

//       <Button size="lg" className="w-full">
//         <Receipt className="mr-2 h-5 w-5" />
//         Proceed to Payment
//       </Button>
//     </section>
//   );
// }