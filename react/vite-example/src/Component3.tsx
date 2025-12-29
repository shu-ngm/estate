import "./App.css";
import { useEstate } from "./estate";

function App() {
  const { setEstate, useSelector } = useEstate("persist");
  const objA = useSelector(
    "obj",
    [
      (obj) => {
        return obj.get("a");
      },
      (a, b) => {
        const aa = a.get("a");
        const ab = b.get("a");
        console.log("🚀 ~ a, b:", aa, ab, aa === ab);

        return aa === ab;
      },
    ],
    []
  );

  console.log("objA", objA);

  return (
    <>
      <div className="card">
        <button
          onClick={() => {
            setEstate({ count3: (count3) => count3 + 1 });
          }}
        >
          count3
        </button>

        <button
          onClick={() => {
            setEstate({
              obj: (obj) => {
                obj.set("a", {
                  ...obj.get("a")!,
                  a: obj.get("a")!.a + 1,
                });
                return obj;
              },
            });
          }}
        >
          obj.a is {objA?.a}
        </button>

        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
