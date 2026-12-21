import { useQuery } from "@tanstack/react-query";
import { services } from "../services";

export function useSession() {
  return useQuery({
    queryKey: ["session"],
    queryFn: () => services.session.getSession(),
    retry: false,
  });
}
