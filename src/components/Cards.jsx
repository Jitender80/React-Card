import React from 'react'

const Cards = (props) => {

   
    
  return (
    <section>
        <div className="w-[300px] bg-sky-400 shadow-2xs rounded-2xl p-4">
           
           {/* 1. Banner Image */}
      <div className="h-[150px] bg-gray-200 rounded-xl overflow-hidden">
        <img
          src={props.banner}
          alt="banner"
          className="w-full h-full object-cover"
        />
      </div>

      {/* 2. Profile + Info */}
      <div className="mt-4 flex flex-col items-center">
        <div className="w-16 h-16 rounded-full overflow-hidden -mt-10 border-2 border-white">
          <img
            src={props.profile}
            alt="#"
            className="w-full h-full object-cover"
          />
        </div>

        <h3 className="mt-2 font-semibold font-bold">{props.user}</h3>
        <p className="text-sm text-black opacity-65">{props.info}</p>
      </div>

      {/* 3. Badge */}
      <div className="mt-3 text-center">
        <span className="px-3 py-1 text-xs bg-purple-100 text-purple-700 rounded-full">
          {props.bag}
        </span>
      </div>

      {/* 4. Stats */}
      <div className="mt-4 flex justify-between text-sm text-center">
        <div>
          ⭐ {props.rat}
          <p className="text-black opacity-60 text-xs font-medium">rating</p>
        </div>
        <div>
          {props.ern}
          <p className="text-black opacity-60 text-xs">earned</p>
        </div>
        <div>
          {props.rats}
          <p className="text-black opacity-60 text-xs">rate</p>
        </div>
      </div>

      {/* 5. Button */}
      <div className="mt-4">
         <button className="
          w-full py-2 
           bg-black text-white 
                 rounded-xl
                 transition-transform duration-200 ease-in-out
                    hover:scale-105 hover:bg-gray-900
          ">
            Get In Touch
      </button>
</div>


          
        </div>
    </section>
  )
}

export default Cards
