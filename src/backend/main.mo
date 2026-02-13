actor {
  var publishedContent : ?Text = null;

  public shared ({ caller }) func savePublishedContent(content : Text) : async () {
    publishedContent := ?content;
  };

  public query ({ caller }) func getPublishedContent() : async ?Text {
    publishedContent;
  };
};
