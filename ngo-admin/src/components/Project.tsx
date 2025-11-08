import { useState } from 'react';
import ImageUpload from './ImageUpload';

const Project = ({ project, onProjectChange, onRemoveProject }) => {
  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description);
  const [images, setImages] = useState(project.images);

  const handleImageUpload = (filePath: string) => {
    const newImages = [...images, filePath];
    setImages(newImages);
    onProjectChange({ ...project, images: newImages });
  };

  const handleRemoveImage = (index: number) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
    onProjectChange({ ...project, images: newImages });
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    onProjectChange({ ...project, name: e.target.value });
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value);
    onProjectChange({ ...project, description: e.target.value });
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <button onClick={onRemoveProject} style={{ float: 'right' }}>Remove Project</button>
      <div>
        <label>Project Name</label>
        <input type="text" value={name} onChange={handleNameChange} />
      </div>
      <div>
        <label>Project Description</label>
        <textarea value={description} onChange={handleDescriptionChange} />
      </div>
      <div>
        <h4>Project Images</h4>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {images.map((image, index) => (
            <div key={index} style={{ margin: '5px' }}>
              <img src={image} alt={`Project image ${index + 1}`} width="100" />
              <button onClick={() => handleRemoveImage(index)}>Remove</button>
            </div>
          ))}
        </div>
        <ImageUpload onUpload={handleImageUpload} />
      </div>
    </div>
  );
};

export default Project;
