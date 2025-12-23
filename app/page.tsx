import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <div className="flex min-h-screen justify-center bg-[#ffbeca] font-sans overflow-x-hidden">
      <div
        id="whole-body"
        className="w-full z-0 absolute top-0 overflow-x-hidden"
      >
        <div className="relative px-6 md:px-24 overflow-x-hidden md:mt-80 text-bbg-darkestpink">
          <div className="w-full bg-bbg-darkerpink  flex px-12 pt-16 rounded-md">
            <div className="flex flex-col w-7/12 leading-none gap-4">
              <h1 className="font-pixelatedLarge md:text-[108px] tracking-tighter " >ART THAT SPEAKS</h1>
              <h1 className="font-pixelatedLarge md:text-[108px] tracking-tighter">CRAFT THAT STAYS</h1>
              <div className="w-full flex justify-center md:mt-10">
                <button

                  className="bg-[#990030] px-5 py-4 text-2xl text-bbg-pink font-pixelatedSmall rounded-sm hover:bg-bbg-darkestpink transition-all duration-300"
                >
                  <Link href="/products" className="no-underline ">Shop the Collection</Link>
                  
                </button>
              </div>
            </div>
            <div className="w-7/12">
              <Image
                src="/images/koziza_hero.png"
                alt="Koziza Hero Image"
                width={500}
                height={500}
                className="w-[120%]"
              />
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}





