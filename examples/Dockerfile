# Copy the report from a named stage
FROM alpine:3 AS build
ARG MODEL=glimmer
RUN echo "$MODEL" > /report

FROM alpine:3
ENV REPORT=/report
COPY --from=build /report /report
CMD ["cat", "/report"]
