import img1 from '../src/assets/img/zhuxin.jpg';
import img2 from '../src/assets/img/fanny.jpg';
import img3 from '../src/assets/img/granger.jpg';
import img4 from '../src/assets/img/chou.jpg';
import img5 from '../src/assets/img/guinever.jpg';
import img6 from '../src/assets/img/ling.jpg';

function SimpleGallery() {
  const images = [img1, img2, img3, img4, img5, img6];

  return (
    <div className="container-fluid text-center py-5 bg-dark">
      <h3 className="text-white mb-4">Galeri Gambar</h3>
      <div className="row">
        {images.map((url, i) => (
          <div key={i} className="col-md-4 mb-4">
            <img
            src={url}
            alt={`Gambar ${i + 1}`}
            className="img-fluid img-thumbnail border border-white p-0 m-1"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default SimpleGallery;
