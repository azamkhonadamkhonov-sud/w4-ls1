import React from 'react';
import { ChevronDown, Plus, ChevronUp, ChevronLeft, ChevronRight } from 'lucide-react';
import Card from '../components/Card/Card';
import img from "../assets/image.png";
import img2 from "../assets/image copy.png";
import img3 from "../assets/image copy 2.png";
import img4 from "../assets/image copy 3.png";
import img5 from "../assets/image copy 4.png";
import img6 from "../assets/image copy 5.png";
import img7 from "../assets/image copy 6.png";
import img8 from "../assets/image copy 7.png";
import img9 from "../assets/image copy 8.png";
import { Button } from '@mui/material';

function Home(params) {
  const categories = ['Транспорт', 'Сельское хозяйство', 'Строительство', 'Погрузочное оборудование'];

  return (
    <>
    <main className='w-[90%] m-auto mt-8 '>
    <d iv className=' lg:flex items-start justify-between '>
    <div className=" font-sans min-h-screen lg:w-[65%] mt-8 mb-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-100 pb-4">
          {categories.map((tab, index) => (
            <button
              key={tab}
              className={`px-6 py-3 rounded-md text-sm font-medium transition-all ${
                index === 0 
                ? 'bg-[#009661] text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 ml-1">Категория</label>
            <div className="relative">
              <select className="w-full p-3 bg-white border border-gray-200 rounded-md appearance-none outline-none focus:border-[#009661] text-sm">
                <option>Грузовики</option>
              </select>
              <ChevronDown className="absolute right-3 top-3 text-gray-500" size={18} />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 ml-1">Страна</label>
            <div className="relative">
              <input 
                type="text" 
                value="Франция; Италия" 
                readOnly
                className="w-full p-3 bg-white border border-gray-200 rounded-md outline-none text-sm"
              />
              <Plus className="absolute right-3 top-3 text-gray-500" size={18} />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 ml-1">Марка</label>
            <div className="relative">
              <select className="w-full p-3 bg-white border border-gray-200 rounded-md appearance-none outline-none text-sm">
                <option>Renault</option>
              </select>
              <ChevronDown className="absolute right-3 top-3 text-gray-500" size={18} />
            </div>
          </div>
          <div className="flex flex-col gap-1 relative">
            <label className="text-xs text-gray-400 ml-1">Модель</label>
            <div className="relative z-20">
              <div className="w-full p-3 bg-white border-2 border-black rounded-t-md flex justify-between items-center cursor-pointer text-sm font-medium">
                <span>Premium 420HP</span>
                <ChevronUp size={18} />
              </div>
              {/* Dropdown Menu */}
              <div className="absolute w-full bg-white border-x border-b border-gray-200 shadow-xl rounded-b-md z-10">
                <div className="p-3 text-gray-400 text-sm hover:bg-gray-50 cursor-pointer">Kangoo Z.E.</div>
                <div className="p-3 text-gray-800 text-sm bg-gray-100 hover:bg-gray-200 cursor-pointer flex justify-between items-center">
                  Dokker van
                  <span className="text-[10px]">👆</span>
                </div>
                <div className="p-3 text-gray-400 text-sm hover:bg-gray-50 cursor-pointer">Traffic</div>
                <div className="p-3 text-gray-400 text-sm hover:bg-gray-50 cursor-pointer">New Master</div>
              </div>
            </div>
          </div>

          {/* Год */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 ml-1">Год (начиная с)</label>
            <div className="relative">
              <select className="w-full p-3 bg-white border border-gray-200 rounded-md appearance-none outline-none text-sm">
                <option>2011</option>
              </select>
              <ChevronDown className="absolute right-3 top-3 text-gray-500" size={18} />
            </div>
          </div>

          {/* Empty Space for alignment */}
          <div className="hidden md:block"></div>

          {/* Пробег */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 ml-1">Пробег до (km)</label>
            <div className="relative">
              <select className="w-full p-3 bg-white border border-gray-200 rounded-md appearance-none outline-none text-sm">
                <option>210000</option>
              </select>
              <ChevronDown className="absolute right-3 top-3 text-gray-500" size={18} />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-white">.</label>
            <div className="relative">
              <select className="w-full p-3 bg-white border border-gray-200 rounded-md appearance-none outline-none text-sm">
                <option>8000</option>
              </select>
              <ChevronDown className="absolute right-3 top-3 text-gray-500" size={18} />
            </div>
          </div>

        </div>

        {/* Search Button */}
        <div className="flex justify-end mt-12">
          <button className="bg-[#009661] text-white px-8 py-4 rounded-md font-bold text-sm hover:bg-[#007a4f] transition-colors uppercase tracking-wider">
            Поиск (3451 результатов)
          </button>
        </div>

      </div>
    </div>
    <Card img={img} f={true} name="Opel COMBO Airco Elct Ramen Stuurbediening" pp="Закрытые грузопассажирские автомобили" ss="1 500€" m="Garage van NieropNetherlands" />
    </d>
    <div className=' mt-8 mb-8'>
      <h1 className='text-4xl mt-8 mb-8'>Топ объявления</h1>
      <div className='flex items-center justify-between lg:flex-wrap overflow-x-auto'>
        <Card img={img} f={false} name="Opel COMBO Airco Elct RamenStuurbediening" m="Netherlands" ss="1 500€"  />
        <Card img={img2} f={false} name="Lider 2020 MODEL NEW FLATBED SEMI" m="Turkey" ss="11 000€"  />
        <Card img={img3} f={false} name="Lider Box type tipper semi trailers 2020" m="Turkey" ss="12 500€"  />
        <Card img={img4} f={false} name="Lider 5 axle Lowbed semi trailers 2020" m="Turkey" ss="58 000€"  />
        <Card img={img5} f={false} name="Ford Transit 2.0 TDCI 130PK EU6 Bakwagen Laadklep 19m3 Airco" m="Netherlands" ss="58 600€"  />
        <Card img={img6} f={false} name="Scania 124 - 420 Topline (MANUAL GEARBOX / BOITE MANUELLE)" m="Turkey" ss="12 350€"  />
        <Card img={img7} f={false} name="Mercedes-Benz VITO 114 cdi koelwagen dag/na 114" m="Netherlands" ss="4 500€"  />
        <Card img={img8} f={false} name="Mercedes-Benz 313 CDI ,Kühlwagen, 2 Schiebetüren 313" m="Turkey" ss="3 950€"  />
      </div>
    </div>
    <div className='m-auto text-center mt-8 pb-8'>
    <Button variant='contained' sx={{color:"white",bgcolor:"#009661"}}>Больше объявлений</Button>
    </div>
    <div className='bg-white lg:p-20 p-6 lg:text-start text-center  flex items-center lg:flex-row flex-col-reverse justify-center mt-8 mb-8'>
      <div className='lg:w-[40%] mt-6 mb-6'>
        <h1 className='text-4xl mt-5 mb-5'>Наши продавцы</h1>
        <p className=' lg:w-[68%] text-gray-400 mb-8'>Мы работаем только  с лучшимы игроками на рынке. Безопасность сделки обеспечена</p>
        <Button variant='contained' sx={{bgcolor:"#009661"}}>показать всех</Button>
      </div>
      <img className='lg:w-[50%]' src={img9} alt="" />
    </div>
    <div className='lg:flex items-center justify-between'>
      <div>
        <h1 className='text-5xl'>Недавно <br />просмотренные</h1>
        <div className='lg:flex items-center gap-4 mt-42 hidden'>
          <Button variant='contained' sx={{color:"#009661",bgcolor:"lightgray"} }><ChevronLeft/></Button>
          <Button variant='contained' sx={{bgcolor:"#008661"} }><ChevronRight/></Button>
        </div>
      </div>
      <div className='lg:w-[70%] flex items-center justify-between overflow-x-auto'>
        <Card img={img} f={false} name="Opel COMBO Airco Elct RamenStuurbediening" m="Netherlands" ss="1 500€"  />
        <Card img={img2} f={false} name="Lider 2020 MODEL NEW FLATBED SEMI" m="Turkey" ss="11 000€"  />
        <Card img={img3} f={false} name="Lider Box type tipper semi trailers 2020" m="Turkey" ss="12 500€"  />
        <Card img={img4} f={false} name="Lider 5 axle Lowbed semi trailers 2020" m="Turkey" ss="58 000€"  />
        <Card img={img5} f={false} name="Ford Transit 2.0 TDCI 130PK EU6 Bakwagen Laadklep 19m3 Airco" m="Netherlands" ss="58 600€"  />
        <Card img={img6} f={false} name="Scania 124 - 420 Topline (MANUAL GEARBOX / BOITE MANUELLE)" m="Turkey" ss="12 350€"  />
        <Card img={img7} f={false} name="Mercedes-Benz VITO 114 cdi koelwagen dag/na 114" m="Netherlands" ss="4 500€"  />
        <Card img={img8} f={false} name="Mercedes-Benz 313 CDI ,Kühlwagen, 2 Schiebetüren 313" m="Turkey" ss="3 950€"  />
      </div>
    </div>
    </main>
    </>
  );
};

export default Home;