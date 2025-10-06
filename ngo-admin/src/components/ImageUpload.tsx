import { useDropzone } from 'react-dropzone';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append('image', file);

  const { data } = await axios.post('/api/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  });

  return data;
};

const ImageUpload = ({ onUpload }: { onUpload: (filePath: string) => void }) => {
  const mutation = useMutation({ 
    mutationFn: uploadImage,
    onSuccess: (data) => {
      onUpload(data.filePath);
    }
   });

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        mutation.mutate(acceptedFiles[0]);
      }
    },
    accept: { 'image/*': [] },
    multiple: false,
  });

  return (
    <div {...getRootProps()} style={{ border: '2px dashed #ccc', padding: '20px', textAlign: 'center' }}>
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop the image here ...</p>
      ) : (
        <p>Drag 'n' drop an image here, or click to select an image</p>
      )}
      {mutation.isPending && <p>Uploading...</p>}
      {mutation.isError && <p>Error uploading image</p>}
    </div>
  );
};

export default ImageUpload;
