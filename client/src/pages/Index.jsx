const IndexPage = () => {
  let num = 0;
  const buttonClicked = (e) => {
    console.log("Button Clicked");
    // console.log("Event: ", e);
    num++;

    console.log(num);
  };

  return (
    <main className="h-screen flex items-center justify-center flex-col">
      <h1 className="num">{num}</h1>
      <button onClick={buttonClicked} className="bg-green-400 px-2">
        Update the Num
      </button>
    </main>
  );
};

export { IndexPage };
