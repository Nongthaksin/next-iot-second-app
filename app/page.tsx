import Image from "next/image";
import img1 from "@/assets/images/img1.png";
import img2 from "@/assets/images/img2.jpg";
import img3 from "@/assets/images/img3.jpg";


export default function Home() {
  return (
    <>
      <div>
        <h1 className="text-center text-3xl mt-10">
          สวัสดี Home
        </h1>
        <h1 className="text-center text-3xl mt-10">
          ยินดีต้อนรับสู่หน้าข้อมูลเกี่ยวกับเรา
        </h1>
        <hr className="my-5" />
        <p className="text-center">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto saepe
          nihil omnis aliquam voluptatibus, ex repellat eveniet corrupti eius
          voluptas quod veritatis dolores voluptate fugit consequatur magnam in
          ipsam deleniti.
        </p>
        <Image src="/img4.jpg" alt="WOW" width={150} height={150} className="inline"/>
        <Image src="/img5.jpg" alt="WEE" width={150} height={150} className="inline"/>
        <br /> <br /> <br />
        <Image src={img1} alt="WEE" width={150} height={150} className="inline"/>
        <Image src={img2} alt="WEE" width={150} height={150} className="inline"/>
        <Image src={img3} alt="WEE" width={150} height={150} className="inline"/>
      </div>
    </>
  );
}
