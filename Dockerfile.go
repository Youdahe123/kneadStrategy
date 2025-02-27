FROM golang:1.24
WORKDIR /app
COPY db_go/go.mod db_go/go.sum ./
RUN go mod tidy
COPY db_go/ ./
RUN go build -o app testing.go
CMD ["./app"]
