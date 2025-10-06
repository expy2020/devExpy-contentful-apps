import { createClient } from "contentful";
import { useState, useEffect } from "react";

const client = createClient({
  space: "wz53dc99ym1s",
  environment: "master", // defaults to 'master' if not set
  accessToken: import.meta.env.VITE_API_KEY,
});

export const useFetchProjects = () => {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  // const [error, setError] = useState(false);

  const getData = async () => {
    try {
      const response = await client.getEntries({ content_type: "project" });
      const projects = response.items.map((item) => {
        const { title, url } = item.fields;
        const id = item.sys.id;
        const img = item?.fields?.image?.fields?.file?.url;
        return { id, title, img, url };
      });
      setProjects(projects);
      setLoading(false);
      // setError(false);
    } catch (error) {
      log(error);
      setLoading(false);
      // setError(true);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return { loading, projects };
};
