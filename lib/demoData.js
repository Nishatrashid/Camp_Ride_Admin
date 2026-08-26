export const demoDrivers = [
  { id:"DRV-1001", name:"Arif Hasan", email:"arif@campride.demo", phone:"01811000001", vehicle_model:"Toyota Axio", vehicle_number:"SYL-11-1234", rating:4.9, total_rides:245, status:"Approved", area:"Sylhet" },
  { id:"DRV-1002", name:"Sabbir Ahmed", email:"sabbir@campride.demo", phone:"01811000002", vehicle_model:"Honda Grace", vehicle_number:"SYL-12-5678", rating:4.8, total_rides:187, status:"Approved", area:"Sylhet" },
  { id:"DRV-1003", name:"Nayeem Rahman", email:"nayeem@campride.demo", phone:"01811000003", vehicle_model:"Toyota Premio", vehicle_number:"SYL-13-9012", rating:4.7, total_rides:156, status:"Approved", area:"Sylhet" },
  { id:"DRV-1004", name:"Imran Hossain", email:"imran@campride.demo", phone:"01811000004", vehicle_model:"Nissan Bluebird", vehicle_number:"SYL-14-3344", rating:4.5, total_rides:76, status:"Pending", area:"Sylhet" }
];

export const demoPassengers = [
  { id:"PAS-2001", student_id:"MU-2026-001", name:"Rahim Ahmed", email:"rahim@student.demo", phone:"01711000001", department:"CSE", pickup_location:"Bateshwar", total_rides:18, status:"Active" },
  { id:"PAS-2002", student_id:"MU-2026-002", name:"Sadia Islam", email:"sadia@student.demo", phone:"01711000002", department:"BBA", pickup_location:"Shahjalal Upashahar", total_rides:27, status:"Active" },
  { id:"PAS-2003", student_id:"MU-2026-003", name:"Tanvir Hasan", email:"tanvir@student.demo", phone:"01711000003", department:"SWE", pickup_location:"Amberkhana", total_rides:34, status:"Active" },
  { id:"PAS-2004", student_id:"MU-2026-004", name:"Nusrat Jahan", email:"nusrat@student.demo", phone:"01711000004", department:"English", pickup_location:"Zindabazar", total_rides:12, status:"Active" }
];

export const demoRides = [
  { id:"CR-3001", passenger_name:"Rahim Ahmed", driver_name:"Arif Hasan", pickup_location:"Bateshwar", destination:"Metropolitan University", fare:180, status:"Completed", payment_status:"Paid" },
  { id:"CR-3002", passenger_name:"Sadia Islam", driver_name:"Sabbir Ahmed", pickup_location:"Shahjalal Upashahar", destination:"Metropolitan University", fare:220, status:"Completed", payment_status:"Paid" },
  { id:"CR-3003", passenger_name:"Tanvir Hasan", driver_name:"Nayeem Rahman", pickup_location:"Amberkhana", destination:"Metropolitan University", fare:150, status:"Ongoing", payment_status:"Pending" },
  { id:"CR-3004", passenger_name:"Nusrat Jahan", driver_name:"Searching", pickup_location:"Zindabazar", destination:"Metropolitan University", fare:190, status:"Searching", payment_status:"Pending" }
];

export const demoPayments = [
  { id:"PAY-4001", ride_id:"CR-3001", passenger_name:"Rahim Ahmed", amount:180, payment_method:"bKash", transaction_id:"BK-DEMO-001", status:"Completed" },
  { id:"PAY-4002", ride_id:"CR-3002", passenger_name:"Sadia Islam", amount:220, payment_method:"Nagad", transaction_id:"NG-DEMO-002", status:"Completed" },
  { id:"PAY-4003", ride_id:"CR-3003", passenger_name:"Tanvir Hasan", amount:150, payment_method:"Cash", transaction_id:"CASH-DEMO-003", status:"Pending" }
];

export const demoComplaints = [
  { id:"CMP-5001", passenger_name:"Rahim Ahmed", subject:"Driver arrived late", description:"Driver arrived around 15 minutes late.", priority:"Medium", status:"Open" },
  { id:"CMP-5002", passenger_name:"Nusrat Jahan", subject:"Fare issue", description:"Fare was higher than expected.", priority:"High", status:"Open" }
];
