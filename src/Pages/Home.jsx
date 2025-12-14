import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';

const Home = () => {
    const { id } = useParams();

    const [lSData, setLSData] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    useEffect(() => {
        const pastes = JSON.parse(localStorage.getItem("myPastes") || "[]");
        setLSData(pastes);

        if (id) {
            const pasteToEdit = pastes.find(item => item.id === id);
            if (pasteToEdit) {
                setTitle(pasteToEdit.title);
                setDescription(pasteToEdit.description);
            }
        }
    }, [id]);


    const handleSubmit = (e) => {
        e.preventDefault();

        const currentDate = new Date().toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });

        if (id) {
            const updatedPaste = lSData.map((item) => {
                return item.id === id ? { ...item, title, description, date: currentDate } : item;
            })

            localStorage.setItem("myPastes", JSON.stringify(updatedPaste));
            setLSData(updatedPaste);
            toast.success("Paste Updated");
        } else {
            const newInputData = {
                id: uuidv4(),
                title,
                description,
                date: currentDate,
            }
            const updatedData = [...lSData, newInputData];
            localStorage.setItem("myPastes", JSON.stringify(updatedData));
            setLSData(updatedData);
            toast.success("Paste Created");
        }
        setTitle("");
        setDescription("");
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="w-[90%] sm:w-[80%] flex flex-col gap-5 mx-auto my-[30px] sm:my-[50px]"
        >
            <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-5">
                <input
                    className="w-full sm:w-[90%] py-2 px-3 border-2 outline-[#2257e6] border-gray-100 rounded"
                    required
                    autoComplete="off"
                    type="text"
                    placeholder="Title"
                    name="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button
                    type="submit"
                    className="bg-[#2257e6] text-sm sm:text-base font-medium text-white py-2.5 px-4 rounded cursor-pointer w-full sm:w-auto whitespace-nowrap"
                >
                    {!id ? "Create Paste" : "Edit Paste"}
                </button>
            </div>

            <div>
                <div className="w-full flex justify-between items-center py-2 px-4 border-2 border-gray-100 rounded">
                    <div className="flex gap-1">
                        <span className="w-[14px] h-[14px] rounded-full bg-red-500"></span>
                        <span className="w-[14px] h-[14px] rounded-full bg-amber-300"></span>
                        <span className="w-[14px] h-[14px] rounded-full bg-green-500"></span>
                    </div>
                </div>

                <div>
                    <textarea
                        className="w-full p-3 border-2 border-gray-100 rounded outline-[#2257e6] resize-none"
                        type="text"
                        required
                        autoComplete="off"
                        rows="12"
                        placeholder="Write your Description Here..."
                        name="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                </div>
            </div>
        </form>

    )
}

export default Home