import { getServices } from "@/lib/api";

export default async function ServicesPage() {

 const services = await getServices();

 return (
   <div>
     <h1>Services</h1>

     {services.map(service => (
       <article key={service.id}>
         <h2>{service.title.rendered}</h2>
       </article>
     ))}

   </div>
 );
}