import React, { use } from 'react';
import Perfume from '../perfume/Perfume';

const Perfumes = ({perfumesPromise}) => {

    const perfumesData = use(perfumesPromise);
    const perfumes = perfumesData.perfumes;
    console.log(perfumes);

    return (
        <div className='grid lg:grid-cols-4 grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto gap-x-3 gap-y-5 py-5'>
            {
                perfumes.map(perfume => <Perfume perfume={perfume} key={perfume.id}></Perfume>)
            }
        </div>
    );
};

export default Perfumes;