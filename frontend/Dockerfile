FROM nginx:alpine
COPY index.html /usr/share/nginx/html/
COPY post.html /usr/share/nginx/html/
COPY novo-post.html /usr/share/nginx/html/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY nginx.conf /etc/nginx/conf.d/default.conf
RUN apk add --no-cache wget
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]
