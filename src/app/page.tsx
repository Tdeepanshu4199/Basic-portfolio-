
export default async function Home() {

  return (
    <main>
      <section className="home section" id="home">
        <div className="container">
          <div className="intro">
            <img
              src="/imgs/logo.png"
              alt="Al Siam Profile"
              className="shadow-dark"
            />
            <h1>Deepanshu Tripathi</h1>
            <p>Computer Science Student </p>
            <div className="social-links">

  <a 
  href="https://leetcode.com/u/t_deepanshu_/" 
  target="_blank"
  className="lc-clean"
>
  <img
    src="/imgs/leetcode.png"
    alt="LeetCode"
    className="lc-icon"
  />
</a>
  <a href="https://github.com/" target="_blank">
    <i className="fa fa-github" />
  </a>

  <a href="https://linkedin.com/in/" target="_blank">
    <i className="fa fa-linkedin" />
  </a>

</div>


          </div>
        </div>
      </section>
    </main>
  );
}
