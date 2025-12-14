import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { LuCopy } from "react-icons/lu";
import toast from 'react-hot-toast';

const ViewPaste = () => {
  const params = useParams();
  const id = params.id;

  const [lSData, setLSData] = useState([]);

  useEffect(() => {
    const pastes = JSON.parse(localStorage.getItem("myPastes") || "[]");
    setLSData(pastes);
  }, [])

  const filteredItem = lSData.filter((item) => {
    return item.id === id;
  })

  return (
    !filteredItem[0] ? (
      <div className='px-4 py-3 text-gray-500 text-sm sm:text-base text-center'>No data Found</div>
    ) : (
      <div className='w-[80%] flex flex-col gap-5 mx-auto my-[30px]'>
        <div className='text-center text-3xl font-medium sm:text-3xl'>
          {filteredItem[0].title}
        </div>

        <div>
          <div className='w-full flex justify-between items-center py-2 px-4 border-2 border-gray-100 rounded'>
            <div className='flex gap-1'>
              <span className='w-[14px] h-[14px] rounded-full bg-red-500'></span>
              <span className='w-[14px] h-[14px] rounded-full bg-amber-300'></span>
              <span className='w-[14px] h-[14px] rounded-full bg-green-500'></span>
            </div>

            <LuCopy
              className='cursor-pointer hover:text-emerald-500'
              onClick={() => {
                if (filteredItem[0].description) {
                  navigator.clipboard.writeText(`${filteredItem[0].description}`);
                  toast.success("Copied!");
                }
              }}>
            </LuCopy>
          </div>

          <div>
            <textarea
              className='w-full p-2.5 border-2 border-gray-100 rounded outline-[#2257e6]'
              rows="15"
              defaultValue={filteredItem[0].description || ""}
            >
            </textarea>
          </div>
        </div>
      </div>
    )
  )
}

export default ViewPaste