import React from 'react';

const Perfume = ({perfume}) => {
    return (
        <div className='flex flex-col justify-center rounded-sm border-[2.5px] border-stone-50 shadow-sm'>
                <div className='h-[250px] overflow-hidden rounded-t-sm relative'>
                    <img src={perfume.image} alt="Image of the perfume"
                    className='h-full w-full object-cover rounded-t-sm hover:scale-125 duration-300' />
                    <p className='absolute bottom-3 right-3 bg-gray-200 px-1.5 py-0.5 rounded-sm text-xs'>{perfume.availability}</p>
                </div>
                <div className='px-3 py-3 flex-1'>
                    <h3 className='font-semibold'>{perfume.name}</h3>
                    <h4 className='text-sm text-stone-500 mb-1'>From <span className='text-[15px] text-sm'>{perfume.brand}</span></h4>
                    <div className='mb-3 hidden'>
                        <p className='text-sm'>Attributes:</p>
                        {
                            (perfume.attributes.main_accords).map(attr => <p className='text-sm text-stone-500'>{attr}</p>)
                        }
                    </div>
                
                    <div className='flex justify-between gap-1 flex-col' >
                        <p className='text-sm text-stone-500'>{perfume.attributes.volume_ml} ml</p>
                        <h3 className='font-semibold text-sm'><span className='text-sm font-normal'>Price: </span>{perfume.price.amount} {perfume.price.currency}</h3>
                    </div>
                </div>
                <button className='w-full bg-purple-800 mt-1 text-white rounded-b-sm font-semibold py-2 cursor-pointer hover:bg-purple-700 hover:text-white duration-150 focus:bg-gray-200 focus:text-black'>View</button>
            </div>
    );
};

export default Perfume;