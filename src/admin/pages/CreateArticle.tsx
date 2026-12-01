import { LuALargeSmall } from "react-icons/lu";
import CustomInput from "../../components/ui/CustomInput";
import { useState } from "react";
import Spinner from "../../components/ui/Spinner";
import { BiFolder, BiSave, BiSend, BiUpload, BiUser, BiX } from "react-icons/bi";
import { CgTag } from "react-icons/cg";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { BsImage, BsInstagram, BsLinkedin, BsThreads, BsTiktok, BsTwitter, BsYoutube } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { Knowledge_content } from "../../types/types";



export default function CreateArticle() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [savingDraft, setSavingDraft] = useState(false)
    const [formValues, setFormValues] = useState<Knowledge_content>({

        content: "",
        image_url: "",
        tagline: "",
        author: "Okeke Chinedu Emmanuel",
        category: "",
        created_at: new Date(),
        status: "",
        slide_link: "",
        thread_link: "",
        tiktok_link: "",
        youtube_link: "",
        facebook_link: "",
        title: "",
        instagram_link: "",
        linkedin_link: "",
        X_link: "",
        modified_at: new Date()
    })




    // this function handles text input change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target


        setFormValues((prev) => ({
            ...prev,
            [name]: value
        }))

    }


    const handleSaveDraft = () => {

    }


    return (
        <form
            className="font-open-sans  h-full py-8 px-5 flex flex-col items-start gap-8   " >



            <div className="w-full flex items-center justify-between gap-6 " >
                <h1 className="text-(--accent-brown) text-2xl font-semibold " >Create New Article</h1>

                <div className="w-fit flex items-center justify-center gap-3 shrink-0 " >
                    <button
                        disabled={isSubmitting || savingDraft}
                        type="button"
                        onClick={handleSaveDraft}
                        className="w-fit flex disabled:cursor-not-allowed items-center gap-2 py-1 px-3 border border-gray-300 rounded-sm text-sm font-medium text-[#000000] cursor-pointer active:scale-95 active:outline-0  " >
                        {savingDraft ? (
                            <Spinner
                                color="#8b6a2b"
                            />
                        ) :
                            (
                                <>
                                    <BiSave size={12} />
                                    Save to Draft
                                </>
                            )}

                    </button>


                    <button
                        disabled={isSubmitting || savingDraft}
                        className="w-fit flex items-center disabled:cursor-not-allowed gap-2 py-1 px-3 rounded-sm text-sm font-medium text-[#ffffff] bg-[#000000] cursor-pointer active:scale-95 active:outline-0  " >

                        {isSubmitting ? (
                            <Spinner
                                color="white"
                            />
                        ) :
                            (
                                <>
                                    <BiSend size={12} />
                                    Publish
                                </>
                            )}

                    </button>
                </div>

            </div>



            {/* The form  */}
            <div className=" w-full flex-1 h-full flex items-stretch gap-5 p-2  " >


                <div className="w-full flex-1 flex items-start flex-col gap-5
             bg-gray-100 border border-gray-200 rounded-sm px-3 py-5 " >

                    {/* The Title input  */}
                    <CustomInput
                        label="Title"
                        placeholder="Deploying a local model"
                        type="text"
                        value={formValues.title}
                        name="title"
                        onChange={handleChange}
                        leftIcon={
                            <LuALargeSmall size={15} />
                        }
                    />


                    {/* The tagline input  */}
                    <CustomInput
                        label="Tagline"
                        placeholder="Deploying a model shouldn't be too hard"
                        type="text"
                        name="tagline"
                        value={formValues.tagline}
                        onChange={handleChange}
                        leftIcon={
                            <CgTag size={15} />
                        }
                    />



                    {/* The text area input  */}
                    <ReactQuill
                        theme="snow"
                        value={formValues.content}
                        onChange={(content) =>
                            setFormValues((prev) => ({
                                ...prev,
                                content,
                            }))
                        }
                        placeholder="Start writing your article content here..."
                        className="w-full h-full max-h-75 "
                    />

                </div>


                <div className="w-full bg-gray-100 border border-gray-200 rounded-sm max-w-xs
                 h-fit flex flex-col items-center gap-7 py-6 px-3  " >

                    {/* The Author input  */}
                    <CustomInput
                        label="Author"
                        placeholder="Okeke Chinedu"
                        type="text"
                        name="author"
                        onChange={handleChange}
                        // value={formValues.author}
                        leftIcon={
                            <BiUser size={15} />
                        }
                    />


                    {/* Image Upload Area */}
                    <div className="w-full flex flex-col gap-3 font-raleway">
                        <span className="font-bold text-sm text-[#64748B] flex items-center gap-2   ">
                            <BsImage size={15} />
                            Product Image
                        </span>
                        <input
                            type="file"
                            // ref={fileInputRef}
                            // onChange={handleImageChange}
                            accept="image/*"
                            className="hidden"
                        />

                        {formValues.image_url ? (
                            <div className="relative w-full h-48 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl overflow-hidden group">
                                <img
                                    src={formValues.image_url}
                                    alt="Product preview" className="w-full h-full object-contain" />
                                <button
                                    type="button"
                                    // onClick={removeImage}
                                    className="absolute top-3 cursor-pointer right-3 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                                >
                                    <BiX size={16} />
                                </button>
                            </div>
                        ) : (
                            <div
                                // onClick={() => fileInputRef.current?.click()}
                                className="w-full border-2 border-dashed border-[#E2E8F0] bg-[#F8FAFC] rounded-xl py-8 px-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#F1F5F9] transition-colors"
                            >
                                <div className="text-[#0F172A]">
                                    <BiUpload size={20} strokeWidth={1.5} />
                                </div>
                                <p className="text-[#0F172A] text-sm font-bold">Click to upload product image</p>
                                <p className="text-[#64748B] text-xs">PNG, JPG (max 5MB)</p>
                            </div>
                        )}
                    </div>



                    {/* The article category select input */}
                    <div className="w-full flex items-start justify-center flex-col gap-2 " >
                        <span className="font-bold text-sm text-[#64748B] flex items-center gap-2   " >
                            <BiFolder size={15} />
                            Category
                        </span>
                        <select
                            // value={formValues.category}
                            onChange={(e) => setFormValues((prev) => ({
                                ...prev,
                                // category: e.target.value as Article["category"]
                            }))}
                            className="w-full px-3 py-1 cursor-pointer border border-gray-300 outline-0 rounded-sm " >
                            {/* {
                                categoryOptions.map((option, i) => (
                                    <option key={i} value={option.value} > {option.label} </option>
                                ))
                            } */}

                        </select>
                    </div>


                    {/* facebook link input  */}
                    <CustomInput
                        label="Facebook Link"
                        placeholder=""
                        type="url"
                        name="facebook_link"
                        onChange={handleChange}
                        value={formValues.facebook_link}
                        leftIcon={
                            <FaFacebook size={15} />
                        }
                    />


                    {/*  Twitter Link input  */}
                    <CustomInput
                        label="Twitter(X) Link"
                        placeholder=""
                        type="url"
                        name="X_link"
                        onChange={handleChange}
                        value={formValues.X_link}
                        leftIcon={
                            <BsTwitter size={15} />
                        }
                    />

                    {/* LinkedIn link input  */}
                    <CustomInput
                        label="LinkedIn Link"
                        placeholder=""
                        type="url"
                        name="linkedin_link"
                        onChange={handleChange}
                        value={formValues.linkedin_link}
                        leftIcon={
                            <BsLinkedin size={15} />
                        }
                    />

                    {/* Instagram link input  */}
                    <CustomInput
                        label="Instagram Link"
                        placeholder=""
                        type="url"
                        name="instagram_link"
                        onChange={handleChange}
                        value={formValues.instagram_link}
                        leftIcon={
                            <BsInstagram size={15} />
                        }
                    />

                    {/* Tiktok link input  */}
                    <CustomInput
                        label="Tiktok Link"
                        placeholder=""
                        type="url"
                        name="tiktok_link"
                        onChange={handleChange}
                        value={formValues.tiktok_link}
                        leftIcon={
                            <BsTiktok size={15} />
                        }
                    />

                    {/* Thread link input  */}
                    <CustomInput
                        label="Threads Link"
                        placeholder=""
                        type="url"
                        name="thread_link"
                        onChange={handleChange}
                        value={formValues.thread_link}
                        leftIcon={
                            <BsThreads size={15} />
                        }
                    />


                    {/* YouTube link input  */}
                    <CustomInput
                        label="YouTube Link"
                        placeholder=""
                        type="url"
                        name="youtube_link"
                        onChange={handleChange}
                        value={formValues.youtube_link}
                        leftIcon={
                            <BsYoutube size={15} />
                        }
                    />



                </div>


            </div>
        </form>
    )
}