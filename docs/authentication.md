Right now, we currently are not creating alpaca_ids for users who sign up with us in Auth0 on the platform. Why? Because, Broker API doesn't offer "email only" paper signup. No, the user has to submit a full KYC form through our platform to Alpaca and then when that comes back, they have paper and live trading enabled at the same time. 

So, this essentially means that for now, when a user doesn't have a Live trading account they wont have paper trading. 

For now, when querying for Alpaca ID, if it is null, we should disable all features until the user signs up with the KYC form. 