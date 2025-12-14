import React, { useEffect, useState } from 'react'
import { CiEdit } from "react-icons/ci";
import { RiDeleteBinLine } from "react-icons/ri";
import { FiEye } from "react-icons/fi";
import { LuCopy } from "react-icons/lu";
import { CiCalendar } from "react-icons/ci";
import { NavLink } from 'react-router-dom';
import toast from 'react-hot-toast';

const AllPastes = () => {

  const [lSData, setLSData] = useState([]);

  const [search, setSearch] = useState("");

  const SearchedPastes = lSData.filter((item) => {
    if (search) {
      return item.title.toLowerCase().includes(search.toLowerCase());
    } else {
      return item;
    }
  })

  useEffect(() => {
    const pastes = JSON.parse(localStorage.getItem("myPastes") || "[]");
    setLSData(pastes);
  }, [])

  const handleDelete = (id) => {
    const remainingItem = lSData.filter((item) => {
      return item.id !== id;
    })

    localStorage.setItem("myPastes", JSON.stringify(remainingItem));
    setLSData(remainingItem);
    toast.success("Deleted");
  }

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied!");
  }

  return (
    <div className="w-[95%] sm:w-[90%] lg:w-[80%] flex flex-col gap-5 mx-auto my-[30px] sm:my-[50px]">

      <input
        className="w-full py-2 px-3 border-2 outline-[#2257e6] border-gray-100 rounded text-sm sm:text-base"
        type="text"
        placeholder="Search Paste here..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="border-2 py-3 border-gray-100 rounded">
        <h1 className="w-full pb-3 px-4 font-semibold text-2xl sm:text-3xl">
          All Pastes
        </h1>

        <div className="border-b-2 border-gray-100"></div>

        {SearchedPastes.length === 0 ? (
          <p className="px-4 py-3 text-gray-500 text-sm sm:text-base text-center">No Pastes Found</p>
        ) : (
          SearchedPastes.map((item) => {
            return (
              <div
                className="w-[98%] m-auto mt-2 flex flex-col sm:flex-row justify-between items-start sm:items-center flex-wrap gap-3 py-3 px-4 border-2 border-gray-100 rounded"
                key={item.id}
              >
                <div className="flex flex-col gap-1 flex-1">
                  <h1 className="font-semibold text-lg md:text-2xl sm:xl">
                    {item.title}
                  </h1>
                  <p className="text-sm text-gray-400 font-normal">
                    {item.description.length > 50
                      ? item.description.substring(0, 50) + "......."
                      : item.description}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:items-end">
                  <div className="flex flex-wrap gap-2">
                    <NavLink to={`/${item.id}`}>
                      <CiEdit className="border-2 border-gray-100 p-[1px] text-[28px] sm:text-[30px] rounded cursor-pointer hover:text-blue-600" />
                    </NavLink>
                    <RiDeleteBinLine
                      onClick={() => handleDelete(item.id)}
                      className="border-2 border-gray-100 p-1 text-2xl sm:text-3xl rounded cursor-pointer hover:text-red-500"
                    />
                    <NavLink to={`/viewpaste/${item.id}`}>
                      <FiEye className="border-2 border-gray-100 p-1 text-2xl sm:text-3xl rounded cursor-pointer hover:text-yellow-300" />
                    </NavLink>
                    <LuCopy
                      onClick={() =>
                        handleCopy(`${item.title}\n${item.description}`)
                      }
                      className="border-2 border-gray-100 p-1 text-2xl sm:text-3xl rounded cursor-pointer hover:text-emerald-500"
                    />
                  </div>

                  <div className="flex gap-2 items-center">
                    <CiCalendar className="text-lg sm:text-xl text-black" />
                    <div className="text-sm font-semibold">{item.date}</div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>

  )
}

export default AllPastes