from config import db

class Contact(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    first_name = db.Column(db.String(80), unique= False, nullable=False)
    last_name = db.Column(db.String(80), unique= False, nullable=False)
    email = db.Column(db.String(100), unique= True, nullable=False)
    message = db.Column(db.Text, unique= False, nullable=False)
    image_url = db.Column(db.String(255))

# to_json trasforma tutto in json cosi posso passarli al fronted gia in json e non doverlo fare li
    def to_json(self):
        return {
            'id': self.id,
            'first_name': self.first_name,
            'last_name': self.last_name,
            'email': self.email,
            'message': self.message,
            'image_url': self.image_url
            }

        # lo snake_case e lo stile di scrittura di python, no camelCase, che e lo stile di scrittura di javascript, quindi per passare i dati al frontend in camelCase, uso to_json per trasformarli in json e poi li passo al frontend in camelCase
