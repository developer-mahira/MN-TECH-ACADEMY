import logoMark from '../assets/logo-mark.png'

export default function CodeWindow() {
  return (
    <div className="code-window">
      <div className="code-titlebar">
        <span className="code-dot"></span>
        <span className="code-dot"></span>
        <span className="code-dot"></span>
        <span className="code-filename">
          <img src={logoMark} alt="" />
          academy.js
        </span>
      </div>
      <div className="code-body">
        <div className="code-line">
          <span className="code-ln">1</span>
          <span>
            <span className="code-kw">const</span> stack <span className="code-punc">=</span>{' '}
            <span className="code-punc">[</span>
            <span className="code-str">"React"</span>
            <span className="code-punc">,</span> <span className="code-str">"Node"</span>
            <span className="code-punc">,</span> <span className="code-str">"MongoDB"</span>
            <span className="code-punc">,</span> <span className="code-str">"Express"</span>
            <span className="code-punc">];</span>
          </span>
        </div>
        <div className="code-line">&nbsp;</div>
        <div className="code-line">
          <span className="code-ln">3</span>
          <span>
            <span className="code-kw">function</span> <span className="code-fn">buildCareer</span>
            <span className="code-punc">(</span>student<span className="code-punc">) {'{'}</span>
          </span>
        </div>
        <div className="code-line">
          <span className="code-ln">4</span>
          <span>
            &nbsp;&nbsp;student.<span className="code-fn">learn</span>
            <span className="code-punc">(</span>stack<span className="code-punc">);</span>
          </span>
        </div>
        <div className="code-line">
          <span className="code-ln">5</span>
          <span>
            &nbsp;&nbsp;student.<span className="code-fn">ship</span>
            <span className="code-punc">(</span>project<span className="code-punc">);</span>
          </span>
        </div>
        <div className="code-line">
          <span className="code-ln">6</span>
          <span>
            &nbsp;&nbsp;<span className="code-kw">return</span>{' '}
            <span className="code-str">"job-ready developer"</span>
            <span className="code-punc">;</span>
          </span>
        </div>
        <div className="code-line">
          <span className="code-ln">7</span>
          <span>
            <span className="code-punc">{'}'}</span>
          </span>
        </div>
        <div className="code-line">&nbsp;</div>
        <div className="code-line">
          <span className="code-ln">9</span>
          <span>
            <span className="code-fn">buildCareer</span>
            <span className="code-punc">(</span>you<span className="code-punc">);</span>
            <span className="code-cursor"></span>
          </span>
        </div>
      </div>
    </div>
  )
}
