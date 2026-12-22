import { LuALargeSmall } from "react-icons/lu";
import CustomInput from "../../components/ui/CustomInput";
import React, { useRef, useState } from "react";
import Spinner from "../../components/ui/Spinner";
import { BiFolder, BiSave, BiSend, BiUpload, BiUser, BiX } from "react-icons/bi";
import { CgTag } from "react-icons/cg";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { BsGithub, BsImage, BsInstagram, BsLinkedin, BsThreads, BsTiktok, BsTwitter, BsYoutube } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { Knowledge_content } from "../../types/types";
import { categoryOptions } from "../../data/form_data";
import toast from "react-hot-toast";
import { supabase } from "../../utils/supabase";



export default function CreateArticle() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [savingDraft, setSavingDraft] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedImage, setSelectedImage] = useState<File | null>(null)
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
        github_link: "",
        title: "",
        instagram_link: "",
        linkedin_link: "",
        X_link: "",
        modified_at: new Date(),
        slug: ""
    })


    console.log(formValues)


    // This function handles the image change
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormValues(prev => ({ ...prev, image: reader.result as string }));
            };
            reader.readAsDataURL(file);
            setSelectedImage(file)
        }
    };


    // This function removes the image
    const removeImage = () => {
        setFormValues(prev => ({ ...prev, image: "" }));
        if (fileInputRef.current) fileInputRef.current.value = "";
    };



    // this function handles text input change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target


        setFormValues((prev) => ({
            ...prev,
            [name]: value
        }))

    }




    // This function uploads the image to the storage
    const uploadImage = async () => {
        if (!selectedImage) {
            toast.error("Please select an image")
            return;
        }

        const filename = `${Date.now()}-${selectedImage.name}`

        const { error } = await supabase.storage
            .from("knowledge_hub_content")
            .upload(filename, selectedImage)

        if (error) {
            console.error("Upload error", error.message)
            toast.error("Upload failed")
            return;
        }

        const { data: publicUrl } = supabase.storage
            .from("knowledge_hub_content")
            .getPublicUrl(filename)

        return publicUrl.publicUrl

    }




    // validation of the input before submission
    const validateForm = (): boolean => {
        // Title validation
        if (!formValues.title.trim()) {
            toast.error("Title is required!");
            return false;
        }

        // Tagline validation
        if (!formValues.tagline.trim()) {
            toast.error("Please provide an article tagline!");
            return false;
        }

        // Content validation (ReactQuill)
        const plainText = formValues.content
            .replace(/<[^>]*>/g, "")
            .replace(/&nbsp;/g, " ")
            .trim();

        if (!plainText) {
            toast.error("Please supply article content!");
            return false;
        }

        // Author validation
        if (!formValues.author.trim()) {
            toast.error("Author name is required!");
            return false;
        }

        // Category validation
        if (!formValues.category.trim()) {
            toast.error("Please select an article category!");
            return false;
        }

        // Featured image validation
        if (!selectedImage && !formValues.image_url) {
            toast.error("Please upload an article image!");
            return false;
        }

        // Image size validation (5MB maximum)
        if (selectedImage && selectedImage.size > 5 * 1024 * 1024) {
            toast.error("Image size must not exceed 5MB!");
            return false;
        }

        // Image format validation
        if (
            selectedImage &&
            !["image/jpeg", "image/png", "image/webp"].includes(selectedImage.type)
        ) {
            toast.error("Only JPG, PNG, and WEBP images are allowed!");
            return false;
        }


        return true;
    };





    // THIS FUNCTION HANDLES FORM SUBMISSION
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        // validate form
        if (!validateForm()) return;

        setIsSubmitting(true)

        const imageUrl = await uploadImage()

        if (!imageUrl) {
            setIsSubmitting(false)
            return;
        };


        const { error } = await supabase
            .from("knowledge_hub")
            .insert<Knowledge_content>({
                title: formValues.title,
                content: formValues.content,
                author: formValues.author,
                category: formValues.category,
                image_url: imageUrl,
                slide_link: formValues.slide_link,
                tagline: formValues.tagline,
                thread_link: formValues.thread_link,
                facebook_link: formValues.facebook_link,
                youtube_link: formValues.youtube_link,
                tiktok_link: formValues.tiktok_link,
                instagram_link: formValues.instagram_link,
                linkedin_link: formValues.linkedin_link,
                X_link: formValues.X_link,
                github_link: formValues.github_link,
                modified_at: formValues.modified_at,
                slug: formValues.title
                    .toLowerCase()
                    .replace(/\s+/g, '-')
                    .replace(/[^\w-]/g, '')
            })

        if (error) {
            setIsSubmitting(false)
            console.error("Failed to upload article", error)
            toast.error("Failed to upload article!")
            return;
        }

        toast.success("Article uploaded successfully!")
        setIsSubmitting(false)
        setFormValues({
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
            github_link: "",
            modified_at: new Date(),
            slug: ""
        })

    }


    const handleSaveDraft = async () => {
        if (!formValues.title.trim()) {
            toast.error("Title is required to save draft!")
            return
        }


        setSavingDraft(true)

        let imageUrl = formValues.image_url

        // only upload if a file exists
        if (selectedImage) {
            imageUrl = await uploadImage()
        }

        const { error } = await supabase
            .from("knowledge_hub")
            .insert<Knowledge_content>({
                title: formValues.title,
                content: formValues.content,
                author: formValues.author,
                category: formValues.category,
                image_url: imageUrl,
                slide_link: formValues.slide_link,
                status: "Draft",
                tagline: formValues.tagline,
                thread_link: formValues.thread_link,
                facebook_link: formValues.facebook_link,
                youtube_link: formValues.youtube_link,
                tiktok_link: formValues.tiktok_link,
                instagram_link: formValues.instagram_link,
                linkedin_link: formValues.linkedin_link,
                X_link: formValues.X_link,
                github_link: formValues.github_link,
                modified_at: formValues.modified_at,
                slug: formValues.title
                    .toLowerCase()
                    .replace(/\s+/g, '-')
                    .replace(/[^\w-]/g, '')
            })

        if (error) {
            console.error(error);
            toast.error("Failed to save draft");
            setSavingDraft(false);
            return;
        }

        toast.success("Draft saved");
        setSavingDraft(false);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="font-open-sans  h-full py-8 px-5 flex flex-col items-start gap-8   " >

            <div className="w-full flex items-center justify-between gap-6 " >
                <h1 className="text-(--accent-brown) text-2xl font-semibold " >Create New Article</h1>

                <div className="w-fit flex items-center justify-center gap-3 shrink-0 " >
                    <button
                        disabled={isSubmitting || savingDraft}
                        type="button"
                        onClick={handleSaveDraft}
                        className="w-fit flex disabled:cursor-not-allowed items-center gap-2 py-1 px-3 border border-gray-300
                         rounded-sm text-sm font-medium text-[#000000] cursor-pointer active:scale-95 active:outline-0  " >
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
                        className="w-fit flex items-center disabled:cursor-not-allowed gap-2 py-1 px-3 rounded-sm text-sm font-medium
                         text-[#ffffff] bg-[#000000] cursor-pointer active:scale-95 active:outline-0  " >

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
                        value={formValues.author}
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
                            ref={fileInputRef}
                            onChange={handleImageChange}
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
                                    onClick={removeImage}
                                    className="absolute top-3 cursor-pointer right-3 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                                >
                                    <BiX size={16} />
                                </button>
                            </div>
                        ) : (
                            <div
                                onClick={() => fileInputRef.current?.click()}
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
                            value={formValues.category}
                            onChange={(e) => setFormValues((prev) => ({
                                ...prev,
                                category: e.target.value as Knowledge_content["category"]
                            }))}
                            className="w-full px-3 py-1 cursor-pointer border border-gray-300 outline-0 rounded-sm " >
                            {
                                categoryOptions.map((option, i) => (
                                    <option key={i} value={option.value} > {option.label} </option>
                                ))
                            }

                        </select>
                    </div>


                    {/* facebook link input  */}
                    <CustomInput
                        label="Facebook Link"
                        placeholder="Enter Facebook post URL"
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
                        placeholder="Enter X post URL"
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
                        placeholder="Enter LinkedIn post URL"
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
                        placeholder="Enter Instagram post URL"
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
                        placeholder="Enter TikTok post URL "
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
                        placeholder="Enter Threads post URL "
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
                        placeholder="Enter YouTube video URL"
                        type="url"
                        name="youtube_link"
                        onChange={handleChange}
                        value={formValues.youtube_link}
                        leftIcon={
                            <BsYoutube size={15} />
                        }
                    />


                    {/* Slide link input  */}
                    <CustomInput
                        label="Slide Link"
                        placeholder="Paste your presentation link (Google Slides, Canva, etc.)"
                        type="url"
                        name="slide_link"
                        onChange={handleChange}
                        value={formValues.slide_link}
                        leftIcon={
                            <BsYoutube size={15} />
                        }
                    />


                    {/* Github link input */}
                    <CustomInput
                        label="Github Link"
                        placeholder="Paste the Github link"
                        type="url"
                        name="github_link"
                        onChange={handleChange}
                        value={formValues.github_link}
                        leftIcon={
                            <BsGithub size={15} />
                        }
                    />



                </div>


            </div>
        </form>
    )
}