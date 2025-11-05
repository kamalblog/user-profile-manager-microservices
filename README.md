# Car Booking System API

 **Node.js + Express + MySQL (Sequelize)** 
based REST API for car rental management.  
It includes Authentication, Car Management, Booking system with overlap prevention,  
Audit logging, and Swagger API documentation.




## Tech Stack

| Layer | Technology |
|--------|-------------|
| Backend | Node.js, Express.js |
| Database | MySQL + Sequelize ORM |
| Authentication | JWT (Access + Refresh Token) |
| Password Security | bcrypt |
| Validation | Express |
| Documentation | Swagger (OpenAPI 3.0) |
| Testing | Jest + Supertest |
| validator | validator |
| Rabbitmq | Rabbitmq  |
| Api Gateway | 
| Proxy | Proxy |
| Microservices | 



## ⚙️ Setup Instructions
Run app : npm run dev(all services)
URL : http://localhost:8080/auth/api-docs/#/
URL : http://localhost:8080/cars/api-docs/#/
URL : http://localhost:8080/bookings/api-docs/#/
Run Test : npm test
for Rabbitmq:  for create image:
  docker run : docker run -d --hostname my-rabbit --name carbooking-rabbit \ -p 5672:5672 -p 15672:15672 rabbitmq:3-management
URL : http://localhost:15672
user: guest
pass :  guest

### 1️⃣ Clone the Repository

git clone https://github.com/your-username/car-booking-system.git
cd car-booking-system



