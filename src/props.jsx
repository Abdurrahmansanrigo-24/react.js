
function G(props) {
  return (
    <>
      <img src={props.name}  width="200" className='border border-4  ml-3'/>
    </>
  );
}

function Props() {
  return (
    <>
      <h1 className='text-center'>Hero ML</h1>
      <G name={A}/>
    </>
  );
}

export default Props;