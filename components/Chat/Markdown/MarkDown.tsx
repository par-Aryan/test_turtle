import React, {
  FC,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import styles from "./markdown.module.scss";
import "github-markdown-css";
import pkg from "react-copy-to-clipboard";
const { CopyToClipboard } = pkg;
import ReactMarkdown from "react-markdown";
import reactNodeToString from "react-node-to-string";
import rehypeHighlight from "rehype-highlight";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import supersub from "remark-supersub";
import hljs from "highlight.js";
import { cx } from "../../../utils/index";
import javascript from "highlight.js/lib/languages/javascript";
import "highlight.js/styles/default.css";
import { FaCode } from "react-icons/fa6";

hljs.registerLanguage("javascript", javascript);

function CustomCode(props: { children: ReactNode; className?: string }) {
  const [copied, setCopied] = useState(false);

  const code = useMemo(
    () => reactNodeToString(props.children),
    [props.children]
  );

  const handleCopy = useCallback(() => {
    setCopied(true);
  }, []);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (copied) {
      timeoutId = setTimeout(() => setCopied(false), 1000);
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [copied]);

  return (
    <div className={styles.mainCon}>
      <div className={styles.subCon}>
        <CopyToClipboard text={code} onCopy={handleCopy}>
          <div className={styles.head}>
            <FaCode style={{ fontSize: "18px" }} />
            <span>{copied ? "Copied" : "Copy Code"}</span>
          </div>
        </CopyToClipboard>
      </div>
      <code className={cx(props.className, "px-4")}>{props.children}</code>
    </div>
  );
}

const MarkDown: FC<{ children: string }> = ({ children }) => {
  const components = useMemo(
    () => ({
      // @ts-ignore
      a: (props) => {
        if (!props.title) {
          return <a {...props} />;
        }
        return null;
      },
      code: ({ node, inline, className, children, ...props }: any) => {
        if (inline) {
          return (
            <code className={className} {...props}>
              {children}
            </code>
          );
        }
        return <CustomCode className={className}>{children}</CustomCode>;
      },
    }),
    []
  );

  return (
    <ReactMarkdown
      // @ts-ignore
      remarkPlugins={[remarkMath, supersub, remarkBreaks, remarkGfm]}
      rehypePlugins={[[rehypeHighlight, { detect: true, ignoreMissing: true }]]}
      className={`markdown-body ${styles.markdownCustom} !text-base font-normal`}
      components={components}
    >
      {children}
    </ReactMarkdown>
  );
};

export default MarkDown;

// import React, {
//   FC,
//   ReactNode,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import styles from "./markdown.module.scss";
// import "github-markdown-css";
// import { CopyToClipboard } from "react-copy-to-clipboard";
// import ReactMarkdown from "react-markdown";
// import reactNodeToString from "react-node-to-string";
// import rehypeHighlight from "rehype-highlight";
// import remarkBreaks from "remark-breaks";
// import remarkGfm from "remark-gfm";
// import remarkMath from "remark-math";
// import supersub from "remark-supersub";
// import hljs from "highlight.js";
// import { cx } from "../../../utils";
// import javascript from "highlight.js/lib/languages/javascript";
// import "highlight.js/styles/night-owl.css";
// hljs.registerLanguage("javascript", javascript);
// import { FaCode } from "react-icons/fa6";
// function CustomCode(props: { children: ReactNode; className?: string }) {
//   const [copied, setCopied] = useState(false);

//   const code = useMemo(
//     () => reactNodeToString(props.children),
//     [props.children]
//   );

//   useEffect(() => {
//     if (copied) {
//       setTimeout(() => setCopied(false), 1000);
//     }
//   }, [copied]);

//   return (
//     <div className={styles.mainCon}>
//       <div className={styles.subCon}>
//         <CopyToClipboard text={code} onCopy={() => setCopied(true)}>
//           <div className={styles.head}>
//             {/* <BsClipboard /> */}
//             <FaCode style={{ fontSize: "18px" }} />
//             <span>{copied ? "Copied" : "Copy Code"}</span>
//           </div>
//         </CopyToClipboard>
//       </div>
//       <code className={cx(props.className, "px-4")}>{props.children}</code>
//     </div>
//   );
// }

// const MarkDown: FC<{ children: string }> = ({ children }) => {
//   return (
//     <ReactMarkdown
//       remarkPlugins={[remarkMath, supersub, remarkBreaks, remarkGfm]}
//       rehypePlugins={[[rehypeHighlight, { detect: true, ignoreMissing: true }]]}
//       className={`markdown-body ${styles.markdownCustom} !text-base font-normal`}
//       components={{
//         // @ts-ignore
//         a: ({ node, ...props }) => {
//           if (!props.title) {
//             return <a {...props} />;
//           }
//         },
//         code: ({ node, inline, className, children, ...props }: any) => {
//           if (inline) {
//             return (
//               <code className={className} {...props}>
//                 {children}
//               </code>
//             );
//           }
//           return <CustomCode className={className}>{children}</CustomCode>;
//         },
//       }}
//     >
//       {children}
//     </ReactMarkdown>
//   );
// };

// export default MarkDown;
