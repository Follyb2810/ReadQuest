
// import * as React from "react";
// import { useField } from "formik";
// import { cn } from "@/lib/utils";
// import {
//   Upload,
//   X,
//   FileText,
//   Image as ImageIcon,
//   Music,
//   Video,
// } from "lucide-react";
// import Image from "next/image";

// export type UploadPreset = "all" | "image" | "document" | "media";

// const ACCEPT_FILE_MAP: Record<UploadPreset, string> = {
//   all: "*/*",
//   image: "image/*",
//   document: "application/pdf,.doc,.docx,.xls,.xlsx,.txt",
//   media: "video/*,audio/*",
// };

// const getFileIcon = (file: File, accept?: UploadPreset) => {
//   if (accept === "image" || file.type.startsWith("image/")) {
//     return <ImageIcon className="h-5 w-5 text-blue-500" />;
//   }
//   if (
//     accept === "media" ||
//     file.type.startsWith("video/") ||
//     file.type.startsWith("audio/")
//   ) {
//     return file.type.startsWith("video/") ? (
//       <Video className="h-5 w-5 text-purple-500" />
//     ) : (
//       <Music className="h-5 w-5 text-green-500" />
//     );
//   }
//   return <FileText className="h-5 w-5 text-gray-500" />;
// };

// export interface FormUploadProps {
//   name: string;
//   label?: string;
//   required?: boolean;
//   containerClassName?: string;
//   accept?: UploadPreset;
//   multiple?: boolean;
//   maxSizeMB?: number;
//   showPreview?: boolean;
//   onFileChange?: (files: File | File[] | null) => void;
// }

// export function FormUpload({
//   name,
//   label,
//   required = false,
//   containerClassName = "",
//   accept = "document",
//   multiple = false,
//   maxSizeMB,
//   showPreview = true,
//   onFileChange,
// }: FormUploadProps) {
//   const [field, meta, helpers] = useField(name);
//   const [isDragging, setIsDragging] = React.useState(false);
//   const [previews, setPreviews] = React.useState<string[]>([]);
//   const hasError = !!meta.error && meta.touched;

//   const fileInputRef = React.useRef<HTMLInputElement | null>(null);

//   const inputAccept = ACCEPT_FILE_MAP[accept];

//   const validateFiles = (files: File[]): File[] => {
//     let validFiles = files;

//     if (maxSizeMB) {
//       validFiles = validFiles.filter(
//         (file) => file.size <= maxSizeMB * 1024 * 1024,
//       );
//       const oversizedCount = files.length - validFiles.length;
//       if (oversizedCount > 0) {
//         helpers.setError(`File size must be less than ${maxSizeMB}MB`);
//         setTimeout(() => helpers.setError(undefined), 3000);
//       }
//     }

//     const acceptedTypes = ACCEPT_FILE_MAP[accept];
//     if (acceptedTypes !== "*/*") {
//       const allowedExtensions = acceptedTypes
//         .split(",")
//         .map((ext) => ext.trim().toLowerCase());
//       validFiles = validFiles.filter((file) => {
//         const fileExtension = `.${file.name.split(".").pop()?.toLowerCase()}`;
//         const fileType = file.type;

//         return allowedExtensions.some(
//           (allowed) =>
//             allowed === fileType ||
//             allowed === fileExtension ||
//             (allowed.endsWith("/*") &&
//               fileType.startsWith(allowed.replace("/*", "/"))),
//         );
//       });
//     }

//     return validFiles;
//   };

//   const generatePreviews = (files: File[]) => {
//     if (!showPreview) return;

//     const newPreviews: string[] = [];
//     files.forEach((file) => {
//       if (file.type.startsWith("image/")) {
//         const reader = new FileReader();
//         reader.onloadend = () => {
//           setPreviews((prev) => [...prev, reader.result as string]);
//         };
//         reader.readAsDataURL(file);
//       } else {
//         newPreviews.push("");
//       }
//     });
//     setPreviews(newPreviews);
//   };

//   const handleFiles = (files: File[]) => {
//     if (files.length === 0) return;

//     let validFiles = validateFiles(files);

//     if (!multiple && validFiles.length > 0) {
//       validFiles = [validFiles[0]];
//     }

//     if (validFiles.length === 0) {
//       helpers.setValue(multiple ? [] : null);
//       setPreviews([]);
//       return;
//     }

//     const newValue = multiple ? validFiles : validFiles[0];
//     helpers.setValue(newValue);
//     onFileChange?.(newValue);

//     if (showPreview) {
//       setPreviews([]);
//       generatePreviews(validFiles);
//     }
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.currentTarget.files;
//     if (!files) return;
//     handleFiles(Array.from(files));
//   };

//   const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(true);
//   };

//   const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(false);
//   };

//   const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(false);

//     const files = Array.from(e.dataTransfer.files);
//     if (files.length > 0) {
//       handleFiles(files);
//     }
//   };

//   const handleClick = () => {
//     fileInputRef.current?.click();
//   };

//   const removeFile = (index?: number) => {
//     if (multiple) {
//       const currentFiles = (field.value as File[]) || [];
//       const newFiles = currentFiles.filter((_, i) => i !== index);
//       helpers.setValue(newFiles.length > 0 ? newFiles : []);
//       setPreviews(previews.filter((_, i) => i !== index));
//     } else {
//       helpers.setValue(null);
//       setPreviews([]);
//     }
//     onFileChange?.(null);

//     if (fileInputRef.current) {
//       fileInputRef.current.value = "";
//     }
//   };

//   const formatFileSize = (bytes: number): string => {
//     if (bytes === 0) return "0 Bytes";
//     const k = 1024;
//     const sizes = ["Bytes", "KB", "MB", "GB"];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
//   };

//   const value = field.value;
//   const hasFiles = multiple
//     ? (value as File[])?.length > 0
//     : value !== null && value !== undefined;

//   const renderFileList = () => {
//     if (!hasFiles) return null;

//     if (multiple && Array.isArray(value)) {
//       return (
//         <div className="mt-3 space-y-2">
//           {value.map((file: File, index: number) => (
//             <div
//               key={index}
//               className="flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-gray-200"
//             >
//               <div className="flex items-center gap-2 flex-1 min-w-0">
//                 {getFileIcon(file, accept)}
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-medium text-gray-700 truncate">
//                     {file.name}
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     {formatFileSize(file.size)}
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => removeFile(index)}
//                 className="p-1 hover:bg-gray-200 rounded-full transition-colors"
//               >
//                 <X className="h-4 w-4 text-gray-500" />
//               </button>
//             </div>
//           ))}
//         </div>
//       );
//     }

//     if (!multiple && value instanceof File) {
//       return (
//         <div className="mt-3 flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
//           <div className="flex items-center gap-2 flex-1 min-w-0">
//             {getFileIcon(value, accept)}
//             <div className="flex-1 min-w-0">
//               <p className="text-sm font-medium text-gray-700 truncate">
//                 {value.name}
//               </p>
//               <p className="text-xs text-gray-500">
//                 {formatFileSize(value.size)}
//               </p>
//             </div>
//           </div>
//           <button
//             type="button"
//             onClick={() => removeFile()}
//             className="p-1 hover:bg-gray-200 rounded-full transition-colors"
//           >
//             <X className="h-4 w-4 text-gray-500" />
//           </button>
//         </div>
//       );
//     }

//     return null;
//   };

//   const renderPreviews = () => {
//     if (!showPreview || previews.length === 0) return null;

//     return (
//       <div className="mt-3 grid grid-cols-3 gap-2">
//         {previews.map(
//           (preview, index) =>
//             preview && (
//               <div key={index} className="relative group">
//                 {/* <img
//                   src={preview}
//                   alt={`Preview ${index + 1}`}
//                   className="w-full h-20 object-cover rounded-lg border border-gray-200"
//                 /> */}
//                 <Image
//                   src={preview}
//                   alt={`Preview ${index + 1}`}
//                   width={200}
//                   height={80}
//                   className="w-full h-20 object-cover rounded-lg border border-gray-200"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => removeFile(index)}
//                   className="absolute top-1 right-1 p-0.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
//                 >
//                   <X className="h-3 w-3" />
//                 </button>
//               </div>
//             ),
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className={cn("flex flex-col gap-1 w-full", containerClassName)}>
//       {label && (
//         <label className="text-sm font-medium text-gray-700">
//           {label} {required && <span className="text-red-500">*</span>}
//         </label>
//       )}

//       <div
//         onClick={handleClick}
//         onDragOver={handleDragOver}
//         onDragLeave={handleDragLeave}
//         onDrop={handleDrop}
//         className={cn(
//           "relative flex flex-col items-center justify-center gap-2 p-6 rounded-lg border-2 border-dashed cursor-pointer transition-all duration-200",
//           isDragging
//             ? "border-[#1AA45D] bg-[#1AA45D]/10 scale-[1.01]"
//             : hasError
//               ? "border-red-500 bg-red-50"
//               : hasFiles
//                 ? "border-[#1AA45D] bg-[#1AA45D]/5"
//                 : "border-gray-300 bg-[rgba(246,248,247,0.5)] hover:border-[#1AA45D] hover:bg-[#1AA45D]/5",
//         )}
//       >
//         <Upload
//           className={cn(
//             "h-10 w-10 transition-colors",
//             isDragging
//               ? "text-[#1AA45D]"
//               : hasError
//                 ? "text-red-500"
//                 : "text-gray-400",
//           )}
//         />

//         <div className="text-center">
//           <p className="text-sm text-gray-600">
//             {isDragging ? (
//               <span className="text-[#1AA45D] font-medium">
//                 Drop your files here
//               </span>
//             ) : (
//               <>
//                 <span className="text-[#1AA45D] font-medium">
//                   Click to upload
//                 </span>
//                 <span className="text-gray-500"> or drag and drop</span>
//               </>
//             )}
//           </p>
//           <p className="text-xs text-gray-500 mt-1">
//             {accept === "image" && "PNG, JPG, GIF"}
//             {accept === "document" && "PDF, DOC, DOCX, XLS, XLSX, TXT"}
//             {accept === "media" && "MP4, MP3, AVI, MOV"}
//             {accept === "all" && "Any file type"}
//             {maxSizeMB && ` (Max ${maxSizeMB}MB)`}
//             {multiple && " (Multiple files allowed)"}
//           </p>
//         </div>

//         <input
//           ref={fileInputRef}
//           type="file"
//           name={name}
//           accept={inputAccept}
//           multiple={multiple}
//           onChange={handleChange}
//           className="hidden"
//         />
//       </div>

//       {renderFileList()}
//       {renderPreviews()}

//       {hasError && (
//         <span className="text-xs text-red-500 mt-1">
//           {meta.error as string}
//         </span>
//       )}
//     </div>
//   );
// }

